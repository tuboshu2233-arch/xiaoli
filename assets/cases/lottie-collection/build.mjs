import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const hex=s=>s.match(/\w\w/g).map(x=>parseInt(x,16)/255);
const colors={blue:hex('326fff'),cyan:hex('19d9cf'),ink:hex('e2edf4'),muted:hex('7f98ad'),panel:hex('10334b'),green:hex('2fd6a3'),red:hex('ff6b79')};
function recolor(key,c){
 const [r,g,b]=c;let target;
 if(key==='success')target=colors.green;
 else if(key==='error')target=(r+g+b)<.3?colors.red:colors.ink;
 else if(key==='dots')target=colors.cyan;
 else if(key==='ring')target=r-g>.12?colors.blue:colors.cyan;
 else if(key==='toggle')target=Math.max(r,g,b)-Math.min(r,g,b)<.15?(r>.9?colors.ink:colors.panel):colors.cyan;
 else if(key==='bell')target=r>g+.2?colors.red:colors.cyan;
 else if(key==='badge')target=r>g+.18?colors.cyan:(r>.75?colors.ink:colors.blue);
 else target=r+g+b>2.6?colors.panel:(b>r+.08?colors.blue:colors.muted);
 return [...target,...(c.length===4?[c[3]]:[])];
}
function walk(value,key){
 if(!value||typeof value!=='object')return;
 // Preserve geometry, timings, paths, masks and all raw sources; adapt shape paint only.
 if(['fl','st'].includes(value.ty)&&value.c){
  if(value.c.a===0)value.c.k=recolor(key,value.c.k);
  else for(const frame of value.c.k)for(const prop of ['s','e'])if(frame[prop])frame[prop]=recolor(key,frame[prop]);
 }
 // Remove the authoring white solid plate from Error; icon shapes remain untouched.
 if(key==='error'&&value.ty===1&&value.nm==='Plate_white')value.ks.o={a:0,k:0};
 for(const child of Object.values(value))if(typeof child==='object')walk(child,key);
}
const manifest=JSON.parse(fs.readFileSync(path.join(root,'source-manifest.json'),'utf8'));
const data={};
for(const item of manifest){
 const raw=fs.readFileSync(path.join(root,'sources',item.id+'.json'));
 if(crypto.createHash('sha256').update(raw).digest('hex')!==item.sha256OriginalJSON)throw Error('Original source hash mismatch: '+item.id);
 const animation=JSON.parse(raw);walk(animation,item.id);data[item.id]=animation;
 const adapted=JSON.stringify(animation);fs.writeFileSync(path.join(root,'animations',item.id+'.json'),adapted+'\n');
 item.sha256ThemedJSON=crypto.createHash('sha256').update(adapted+'\n').digest('hex');
 item.adaptation='Paint colors mapped to site blue/cyan; success green/error red. Error white background plate hidden. Paths and timing preserved.';
}
fs.writeFileSync(path.join(root,'animation-data.js'),'window.LOTTIE_ANIMATIONS='+JSON.stringify(data)+';\nwindow.LOTTIE_SOURCES='+JSON.stringify(manifest)+';\n');
fs.writeFileSync(path.join(root,'source-manifest.json'),JSON.stringify(manifest,null,2)+'\n');
console.log('Built 8 offline Lottie animations; original hashes verified.');
