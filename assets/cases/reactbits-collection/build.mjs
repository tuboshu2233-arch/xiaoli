import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {dirname,resolve,basename} from 'node:path';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const here=dirname(fileURLToPath(import.meta.url));
const shared=resolve(here,'../../../components/react-bits/node_modules');
const require=createRequire(resolve(shared,'esbuild/package.json'));
const {build}=require('esbuild');
const sharedVersions={react:'19.2.6','react-dom':'19.2.6',gsap:'3.15.1','@hugeicons/react':'1.1.10','@hugeicons/core-free-icons':'4.4.0',esbuild:'0.28.2'};
for(const [name,expected] of Object.entries(sharedVersions)){
 const pkg=JSON.parse(await readFile(resolve(shared,name,'package.json'),'utf8'));
 if(pkg.version!==expected)throw new Error(`Shared ${name} version changed: expected ${expected}, received ${pkg.version}.`);
}
const manifest=JSON.parse(await readFile(resolve(here,'source-manifest.json'),'utf8'));
const {mkdir}=await import('node:fs/promises');
const {execFileSync}=await import('node:child_process');
for(const source of manifest.files.filter(file=>file.usedInApplication)){
 const target=resolve(here,source.path);let data;
 try{data=await readFile(target)}catch{await mkdir(dirname(target),{recursive:true});data=execFileSync('curl',['-fsSL',source.url]);await writeFile(target,data)}
 if(createHash('sha256').update(data).digest('hex')!==source.sha256)throw new Error(`Official registry changed: ${source.url}. Review and refresh manifest intentionally.`);
 const registry=JSON.parse(data);const component=registry.name.replace(/-JS-CSS$/,'');
 const directory=resolve(here,'.cache/components',component);await mkdir(directory,{recursive:true});
 for(const file of registry.files){const path=resolve(directory,basename(file.path));try{await readFile(path)}catch{await writeFile(path,file.content)}}
}
const catalog=JSON.parse(await readFile(resolve(here,'catalog.json'),'utf8'));
for(const item of catalog){const registry=JSON.parse(await readFile(resolve(here,'.cache/upstream',`${item.component}-JS-CSS.json`),'utf8'));for(const file of registry.files){const content=await readFile(resolve(here,'.cache/components',item.component,basename(file.path)),'utf8');if(content!==file.content)throw new Error(`Source changed: ${file.path}`)}}
const result=await build({entryPoints:[resolve(here,'main.jsx')],outfile:resolve(here,'app.bundle.js'),bundle:true,jsx:'automatic',minify:true,format:'iife',platform:'browser',target:['safari16','chrome110'],define:{'process.env.NODE_ENV':'"production"'},alias:{react:resolve(shared,'react'),'react-dom':resolve(shared,'react-dom')},nodePaths:[resolve(here,'node_modules'),shared],legalComments:'linked',banner:{js:'/*! React Bits application preview. Copyright (c) 2026 David Haz. MIT + Commons Clause; see licenses/React-Bits-LICENSE.txt. */'},metafile:true});
await writeFile(resolve(here,'build-meta.json'),JSON.stringify({builtOn:'2026-12-02',verifiedOriginalComponents:catalog.length,dependencies:{...sharedVersions,motion:'12.23.12','framer-motion':'12.43.0','motion-dom':'12.43.0','motion-utils':'12.39.0',tslib:'2.9.1'},inputs:Object.keys(result.metafile.inputs),outputs:result.metafile.outputs},null,2));
console.log(`Built ${catalog.length} unmodified React Bits components.`);
