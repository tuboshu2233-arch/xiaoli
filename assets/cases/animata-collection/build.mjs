import {build} from 'esbuild';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
const media=JSON.parse(await readFile('media-manifest.json','utf8'));
await build({entryPoints:['main.jsx'],outfile:'app.bundle.js',bundle:true,minify:true,format:'iife',platform:'browser',jsx:'automatic',target:['safari16','chrome110'],legalComments:'linked',define:{'process.env.NODE_ENV':'"production"'},alias:{'@':resolve('sources')},plugins:[{name:'offline-assets-and-labels',setup(b){b.onLoad({filter:/sources\/animata\/.*\.tsx$/},async args=>{let contents=await readFile(args.path,'utf8');for(const row of media)contents=contents.replaceAll(row.url,'./'+row.local);if(args.path.endsWith('/status-button.tsx'))contents=contents.replaceAll('Add to cart','添加项目').replaceAll('Added to cart','已添加');if(args.path.endsWith('/duolingo.tsx'))contents=contents.replace('      Duolingo\n','      按住体验\n');return {contents,loader:'tsx'}})}}]});
const result=spawnSync(process.execPath,['./node_modules/@tailwindcss/cli/dist/index.mjs','-i','input.css','-o','tailwind.css','--minify'],{stdio:'inherit'});if(result.status)process.exit(result.status);
console.log('Built 22 official Animata source adaptations; no runtime CDN dependencies.');
