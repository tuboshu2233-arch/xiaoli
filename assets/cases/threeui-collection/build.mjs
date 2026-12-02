import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {dirname,resolve} from 'node:path';
import {createRequire} from 'node:module';
const root=dirname(fileURLToPath(import.meta.url));
const require=createRequire(import.meta.url);
const {build}=require('esbuild');
const twRequire=createRequire(import.meta.url);
const {compile}=twRequire('@tailwindcss/node');
const html=await readFile(resolve(root,'runtime/sliding.html'),'utf8');
const classes=[...html.matchAll(/class="([^"]+)"/g)].flatMap(m=>m[1].split(/\s+/));
const compiler=await compile('@import "tailwindcss";',{base:root,onDependency(){}});
await writeFile(resolve(root,'runtime/sliding.css'),compiler.build(classes));
const manifest=JSON.parse(await readFile(resolve(root,'source-manifest.json'),'utf8'));
for(const record of manifest.records){const data=await readFile(resolve(root,'upstream',record.item+'.json'),'utf8');const file=JSON.parse(data).files.find(x=>x.path===record.path);if(createHash('sha256').update(file.code).digest('hex')!==record.sha256)throw Error('Source hash mismatch '+record.path);}
await build({entryPoints:[resolve(root,'main.jsx')],outfile:resolve(root,'app.bundle.js'),bundle:true,minify:true,format:'iife',jsx:'automatic',loader:{'.html':'text'},target:['safari16','chrome110'],legalComments:'linked',define:{'process.env.NODE_ENV':'"production"'},nodePaths:[resolve(root,'../../../components/react-bits/node_modules')]});
console.log('Built 4 free ThreeUI Community examples; source hashes verified.');
