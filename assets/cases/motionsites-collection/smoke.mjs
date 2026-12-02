import {JSDOM,VirtualConsole} from '/tmp/content-example-check/node_modules/jsdom/lib/api.js';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const data=await readFile('cases.js','utf8'),app=await readFile('app.js','utf8'),html=await readFile('index.html','utf8'),catalog=JSON.parse(await readFile('catalog.json','utf8'));
const results=[];
for(const entry of catalog){
 const key=entry.id.replace('ms-',''),errors=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));vc.on('error',(...args)=>errors.push(args.join(' ')));
 const dom=new JSDOM(html,{url:'http://localhost/assets/cases/motionsites-collection/index.html#'+key,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc}),w=dom.window,d=w.document;
 const click=el=>{assert.ok(el,'click target exists');el.dispatchEvent(new w.MouseEvent('click',{bubbles:true,cancelable:true}))};
 const press=el=>el.dispatchEvent(new w.KeyboardEvent('keydown',{key:' ',bubbles:true,cancelable:true}));
 try{
  w.eval(data);w.eval(app);let host=d.querySelector('.effect-host'),root=host.shadowRoot;
  assert.equal(host.dataset.case,key);assert.ok(root.querySelector('style'),'upstream CSS mounted');
  const original=w.motionSitesCases[key].fragment.match(/<style>([\s\S]*?)<\/style>/i)[1];assert.equal(root.querySelector('style').textContent,original,'original source stylesheet unchanged');
  assert.equal(root.querySelectorAll('script').length,0);assert.equal(root.querySelectorAll('link').length,0);
  if(key==='callout'){const target=root.querySelector('.hint');click(target);assert.equal(target.getAttribute('aria-expanded'),'true');assert.equal(target.dataset.active,'true');press(target);assert.equal(target.getAttribute('aria-expanded'),'false')}
  if(key==='icon-label'){const targets=root.querySelectorAll('.iconDiv');assert.equal(targets.length,4);click(targets[0]);assert.equal(targets[0].dataset.active,'true');press(targets[2]);assert.equal(targets[2].dataset.active,'true');assert.equal(targets[0].dataset.active,'false')}
  if(['lock','pin','switch'].includes(key)){const input=root.querySelector('input'),label=root.querySelector('label');assert.equal(input.checked,false);click(label);assert.equal(input.checked,true);assert.equal(label.getAttribute('aria-checked'),'true');press(label);assert.equal(input.checked,false);assert.equal(label.getAttribute('aria-checked'),'false')}
  if(key==='search'){const checkbox=root.querySelector('.checkbox'),input=root.querySelector('.search_input');assert.equal(checkbox.checked,true);assert.equal(input.tabIndex,-1);click(checkbox);assert.equal(checkbox.checked,false);assert.equal(host.dataset.expanded,'true');assert.equal(input.tabIndex,0);assert.equal(root.activeElement,input);input.value='设计系统';input.dispatchEvent(new w.Event('input',{bubbles:true}));assert.match(d.querySelector('output').textContent,/设计系统/);click(checkbox);assert.equal(host.dataset.expanded,'false')}
  if(key==='notification'){assert.equal(host.hidden,false);assert.match(root.textContent,/slideIn/);assert.match(root.querySelector('.notification-text').textContent,/设计稿/);click(d.querySelector('#toggle'));assert.equal(host.hidden,true);assert.equal(d.querySelector('#toggle').textContent,'显示通知');click(d.querySelector('#toggle'));assert.equal(host.hidden,false);assert.match(root.querySelector('.notification-text').textContent,/交付/)}
  if(key==='card-focus'){const cards=root.querySelectorAll('.card');click(cards[0]);assert.equal(cards[0].getAttribute('aria-pressed'),'true');assert.ok(root.querySelector('.has-active'));press(cards[2]);assert.equal(cards[2].getAttribute('aria-pressed'),'true');assert.equal(cards[0].getAttribute('aria-pressed'),'false')}
  if(key==='card-fill'){const card=root.querySelector('a');click(card);assert.equal(card.getAttribute('aria-pressed'),'true');assert.equal(w.location.hash,'#card-fill');press(card);assert.equal(card.getAttribute('aria-pressed'),'false')}
  const previous=host;click(d.querySelector('#reset'));host=d.querySelector('.effect-host');assert.notEqual(host,previous);assert.equal(host.dataset.case,key);assert.equal(host.hidden,false);assert.ok(host.shadowRoot.querySelector('style'));
  assert.equal(errors.length,0,errors.join('\n'));results.push({key,pass:true,sourceStylePreserved:true,realDOMEvents:true,reset:true,errors});
 }catch(e){results.push({key,pass:false,error:e.message,errors})}
 dom.window.close();
}
const manifest=JSON.parse(await readFile('source-manifest.json','utf8'));for(const source of [...manifest.files,manifest.licenseFile])assert.equal(createHash('sha256').update(await readFile(source.path)).digest('hex'),source.sha256);
const evidence=JSON.parse(await readFile('motionsites-evidence.json','utf8'));assert.equal(evidence.length,9);assert.ok(evidence.every(e=>e.freeBadge&&e.publicCardExcerpt.includes('ms-free-badge')));
const allowed=['气泡卡片','点击切换','交互','状态反馈','卡片'];assert.ok(catalog.every(e=>allowed.includes(e.category)));assert.equal(new Set(catalog.map(e=>e.id)).size,9);
const report={testedOn:'2026-12-02',environment:'JSDOM real native input/click/keyboard events; ShadowRoot DOM. CSS animation appearance needs browser review.',results,upstreamHashesVerified:manifest.files.length,licenseHashVerified:true,publicFreeEvidence:9,noRuntimeCDN:true,passed:results.filter(x=>x.pass).length,total:results.length};await writeFile('smoke-results.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));if(results.some(x=>!x.pass))process.exitCode=1;
