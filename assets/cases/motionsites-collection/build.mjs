import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const catalog=JSON.parse(await readFile('catalog.json','utf8'));
const manifest=JSON.parse(await readFile('source-manifest.json','utf8'));
const cases={};
for(const item of manifest.files){const fragment=await readFile(item.path,'utf8');if(createHash('sha256').update(fragment).digest('hex')!==item.sha256)throw Error('Upstream changed: '+item.path);if(/<script|@import|url\(\s*["']?https?:/i.test(fragment))throw Error('Unexpected runtime dependency: '+item.path);const key=item.id.replace('ms-','');cases[key]={...catalog.find(row=>row.id===item.id),fragment};}
await writeFile('cases.js','/* Generated from unchanged MIT originals; source-manifest.json records authors and hashes. */\nwindow.motionSitesCases='+JSON.stringify(cases)+';\n');
console.log(`Built ${Object.keys(cases).length} isolated CSS cases. No network runtime dependencies.`);
