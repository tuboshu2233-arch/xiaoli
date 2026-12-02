import {build} from 'esbuild';
import {readFile,writeFile,copyFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {dirname,resolve} from 'node:path';
const root=dirname(fileURLToPath(import.meta.url));
const records=JSON.parse(await readFile(resolve(root,'upstream/source-records.json'),'utf8'));
for(const record of records){const source=await readFile(resolve(root,`upstream/${record.key}.tsx`));if(createHash('sha256').update(source).digest('hex')!==record.sourceSha256)throw new Error('Upstream source altered: '+record.key)}
await copyFile(resolve(root,'node_modules/antd/dist/antd.dark.min.css'),resolve(root,'antd.dark.min.css'));
await build({entryPoints:[resolve(root,'src/main.jsx')],outfile:resolve(root,'app.bundle.js'),bundle:true,minify:true,format:'iife',platform:'browser',jsx:'automatic',target:['safari16','chrome110'],legalComments:'linked',define:{'process.env.NODE_ENV':'"production"'}});
console.log('Built 7 official content examples; upstream hashes verified.');
