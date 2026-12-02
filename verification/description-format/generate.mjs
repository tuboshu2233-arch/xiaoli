import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root=path.resolve(import.meta.dirname,'../..');
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const start=app.indexOf('const seed=')+'const seed='.length;
const end=app.indexOf('\n];',start)+2;
if(start<11 || end<start)throw new Error('Could not locate seed JSON');
const seed=JSON.parse(app.slice(start,end));
const all=new Map(seed.map(item=>[item.id,item]));
for(const folder of ['portfolio-orbit','portfolio-depth','portfolio-book']){
  const file=path.join(root,'assets/cases',folder,'catalog.json');
  if(fs.existsSync(file))for(const item of JSON.parse(fs.readFileSync(file,'utf8')))all.set(item.id,item);
}
const overrides={};
for(const name of ['manual-overrides.json','rb-lottie-overrides.json']){
  const file=path.join(import.meta.dirname,name);
  if(fs.existsSync(file))Object.assign(overrides,JSON.parse(fs.readFileSync(file,'utf8')));
}
const sectionsOrder=['动效','交互','按键','参数','结构','材质','素材','底图','范围','内容','实现','注意'];
function parse(item){
  if(overrides[item.id])return overrides[item.id];
  const lines=item.note.split(/\n+/).map(s=>s.trim()).filter(Boolean);
  const sections=[];const summary=[];
  for(const line of lines){
    const match=line.match(/^[-*]\s*(?:\*\*)?([^：:]+?)(?:\*\*)?[：:]\s*(.*)$/);
    if(match)sections.push({label:match[1],text:match[2]});else summary.push(line.replace(/^简介[：:]\s*/,''));
  }
  if(sections.length)return {summary:summary.join(' '),sections};
  const sentences=(item.note.match(/[^。！？]+[。！？]?/g)||[]).map(s=>s.trim()).filter(Boolean);
  const intro=sentences.shift() || item.title;
  const grouped=new Map();
  for(const text of sentences){
    const label=/源码|原文|本地|许可|打包|TSX|TypeScript|ShadowRoot|依赖|主题|API|官方配置/.test(text)?'实现':/点击|悬停|聚焦|拖动|重播|暂停|切换|开关|支持/.test(text)?'交互':'动效';
    grouped.set(label,[...(grouped.get(label)||[]),text]);
  }
  if(!grouped.has('动效')&&item.caption)grouped.set('动效',[item.caption+'。']);
  return {summary:intro,sections:[...grouped].sort((a,b)=>sectionsOrder.indexOf(a[0])-sectionsOrder.indexOf(b[0])).map(([label,text])=>({label,text:text.join(' ')}))};
}
const result=Object.fromEntries([...all].map(([id,item])=>[id,parse(item)]));
const target=path.join(root,'assets/case-explanations.js');
fs.writeFileSync(target,'/* Structured case descriptions. Generated from existing metadata plus reviewed sentence grouping. */\nwindow.SHIDONG_CASE_EXPLANATIONS = '+JSON.stringify(result,null,2)+';\n');
const context={window:{}};vm.runInNewContext(fs.readFileSync(target,'utf8'),context);
const records=context.window.SHIDONG_CASE_EXPLANATIONS;
const anomalies=[];
for(const [id,record] of Object.entries(records)){
  if(typeof record.summary!=='string'||!record.summary.trim())throw new Error(`${id}: missing summary`);
  if(!Array.isArray(record.sections)||!record.sections.length)throw new Error(`${id}: missing sections`);
  if(record.summary.includes('\n'))throw new Error(`${id}: summary must be one paragraph`);
  for(const section of record.sections)if(!section.label?.trim()||!section.text?.trim())throw new Error(`${id}: empty label or text`);
  const labels=record.sections.map(s=>s.label);
  if(new Set(labels).size!==labels.length)throw new Error(`${id}: duplicate labels`);
  if(all.get(id).kind==='embed'&&['动效','交互','实现'].some(label=>!labels.includes(label)))anomalies.push({id,missing:['动效','交互','实现'].filter(label=>!labels.includes(label))});
  if(/暂无|暂不支持|无参数/.test(JSON.stringify(record)))anomalies.push({id,reason:'unnecessary absence statement'});
  if(/\/Users\/|file:\/\//.test(JSON.stringify(record)))throw new Error(`${id}: private local path`);
}
const report={total:Object.keys(records).length,seed:seed.length,newHomeCatalogs:[...all.keys()].filter(id=>!seed.some(item=>item.id===id)),reviewedOverrides:Object.keys(overrides).length,structuredOriginal:[...all.values()].filter(x=>x.note.includes('\n- ')).length,labels:Object.values(records).reduce((counts,record)=>{for(const {label} of record.sections)counts[label]=(counts[label]||0)+1;return counts;},{}),anomalies};
fs.writeFileSync(path.join(import.meta.dirname,'validation.json'),JSON.stringify(report,null,2)+'\n');
fs.writeFileSync(path.join(import.meta.dirname,'review.txt'),[...all].map(([id,item])=>`${id}\n原说明：${item.note}\n新说明：${result[id].summary}\n${result[id].sections.map(s=>`- ${s.label}：${s.text}`).join('\n')}\n`).join('\n'));
console.log(JSON.stringify(report,null,2));
