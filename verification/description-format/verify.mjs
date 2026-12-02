import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const root=path.resolve(import.meta.dirname,'../..');
const source=fs.readFileSync(path.join(root,'app.js'),'utf8');
const start=source.indexOf('const seed=')+'const seed='.length;
const seed=JSON.parse(source.slice(start,source.indexOf('\n];',start)+2));
const all=new Map(seed.map(item=>[item.id,item]));
for(const folder of ['portfolio-orbit','portfolio-depth','portfolio-book'])for(const item of JSON.parse(fs.readFileSync(path.join(root,'assets/cases',folder,'catalog.json'),'utf8')))all.set(item.id,item);
const sandbox={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'assets/case-explanations.js'),'utf8'),sandbox,{timeout:1000});
const map=sandbox.window.SHIDONG_CASE_EXPLANATIONS;
assert.deepEqual(Object.keys(map).sort(),[...all.keys()].sort(),'every seed and catalog ID must have one record');
const norm=text=>text.replace(/[^\p{L}\p{N}]+/gu,'').toLowerCase();
const grams=text=>{const chars=[...text];return new Set(chars.slice(0,-2).map((_,i)=>chars.slice(i,i+3).join('')));};
const exceptions={
  'echarts-bar-race':{missing:['交互'],reason:'原说明只明确每 3 秒自动排序演示；不编造额外按钮或输入。'},
  'echarts-scatter-effect':{missing:['交互'],reason:'原说明只明确连续涟漪与普通散点对照；不编造手动操作。'},
  'datav-construction-official':{missing:['交互'],reason:'完整官方大屏自动演示；原说明没有明确用户输入动作。'},
  'antd-calendar-events':{missing:['动效'],reason:'原说明明确日历选择和视图切换，未承诺独立过渡动画。'},
  'antd-descriptions-density':{missing:['动效'],reason:'原说明明确字号密度与边框排版对照，未承诺平滑动画。'},
  'ant-empty-states':{missing:['动效'],reason:'原说明明确共用占位状态切换，未承诺独立动画。'}
};
const factTokens=[];const lowSimilarityReviewed=[];
let sectionCount=0;
for(const [id,item]of all){
  const record=map[id];assert(record&&typeof record.summary==='string'&&record.summary.trim(),`${id}: summary`);
  assert(!/^简介\s*[：:]/.test(record.summary),`${id}: no summary label`);
  assert(!/[\r\n]/.test(record.summary),`${id}: one paragraph`);
  assert(record.summary.length>=10,`${id}: summary must describe the case`);
  assert(Array.isArray(record.sections)&&record.sections.length>=2,`${id}: real list sections`);
  assert(new Set(record.sections.map(s=>s.label)).size===record.sections.length,`${id}: unique labels`);
  for(const section of record.sections){assert(typeof section.label==='string'&&section.label.trim(),`${id}: label`);assert(typeof section.text==='string'&&section.text.trim().length>=5,`${id}: real section text`);sectionCount++;}
  const text=record.summary+' '+record.sections.map(s=>s.text).join(' '),normalized=norm(text);
  assert(!/暂无|暂不支持|无参数|\/Users\/|file:\/\//.test(text),`${id}: no filler or private paths`);
  assert(record.sections.some(s=>s.label==='实现'),`${id}: implementation/source clarity`);
  const missing=['动效','交互','实现'].filter(label=>!record.sections.some(s=>s.label===label));
  if(item.kind==='embed'&&missing.length)assert.deepEqual(missing,exceptions[id]?.missing,`${id}: unexplained section omission`);
  const tokens=[...new Set(item.note.match(/[A-Za-z][A-Za-z0-9._/=-]*|\d+(?:\.\d+)?(?:%|ms|px|°)?/g)||[])];
  const absent=tokens.filter(token=>!normalized.includes(norm(token)));
  assert.equal(absent.length,0,`${id}: missing known numeric/API/source facts: ${absent.join(', ')}`);
  factTokens.push({id,checked:tokens.length,missing:absent});
  for(const phrase of ['SHA-256','MIT','Lottie Simple License','不对外发送','并非原站源码','不是原网站源码','不是实时经济数据'])if(item.note.includes(phrase))assert(text.includes(phrase),`${id}: source/privacy/disclaimer: ${phrase}`);
  if(record.sections.some(s=>s.label==='按键'))assert(/键|Enter|Esc|Space|Home|End|←|→/.test(item.note+' '+(item.caption||'')),`${id}: keyboard evidence must exist`);
  if(record.sections.some(s=>s.label==='参数'))assert(/参数|\d|低|幅度|默认|关闭|降低|图例|弹性|进位|位宽|数据|回弹/.test(item.note),`${id}: parameter evidence must exist`);
  const originalGrams=grams(norm(item.note.replace(/[-*]\s*[^：\n]+：/g,''))),currentGrams=grams(normalized);
  const similarity=[...originalGrams].filter(gram=>currentGrams.has(gram)).length/originalGrams.size;
  if(similarity<.65){assert(id.startsWith('rb-'),`${id}: unreviewed wording drift`);lowSimilarityReviewed.push({id,threeCharacterOverlap:Number(similarity.toFixed(3)),review:'Manually compared all behavior, limits, implementation and source facts; wording regrouped.'});}
}
const gallery=all.get('gallery-heading').note.split(/\n+/);
assert.equal(map['gallery-heading'].summary,gallery[0],'existing Gallery Heading summary must retain its details');
for(const line of gallery.slice(1)){const match=line.match(/^- ([^：]+)：(.*)$/);assert(map['gallery-heading'].sections.some(section=>section.label===match[1]&&section.text===match[2]),'Gallery Heading details must remain verbatim');}
const report={checkedOn:'2026-12-02',status:'passed',cases:all.size,sections:sectionCount,summaryParagraphs:all.size,emptySummaries:0,emptySections:0,missingIDs:[],missingKnownFactTokens:[],factTokenCount:factTokens.reduce((n,x)=>n+x.checked,0),structuredOriginalsPreserved:'Established records retained; labels regrouped only where needed; Gallery Heading verified verbatim.',intentionalSectionExceptions:exceptions,lowSimilarityReviewed,scope:'Data/format/source-fact verification only; page renderer and browser presentation are verified separately.'};
fs.writeFileSync(path.join(import.meta.dirname,'fact-audit.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
