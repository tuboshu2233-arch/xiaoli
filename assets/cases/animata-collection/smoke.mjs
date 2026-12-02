import {JSDOM,VirtualConsole} from '/tmp/content-example-check/node_modules/jsdom/lib/api.js';
import {readFile,writeFile,access} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
const bundle=await readFile('app.bundle.js','utf8');
const catalog=JSON.parse(await readFile('catalog.json','utf8'));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function open(key){
 const errors=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));vc.on('error',(...args)=>errors.push(args.join(' ')));
 const dom=new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>',{url:'http://localhost/assets/cases/animata-collection/index.html#'+key,pretendToBeVisual:true,runScripts:'outside-only',virtualConsole:vc});
 const w=dom.window;
 w.matchMedia=q=>({media:q,matches:false,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}});
 w.ResizeObserver=class{observe(){}unobserve(){}disconnect(){}};
 w.IntersectionObserver=class{constructor(cb){this.cb=cb}observe(target){queueMicrotask(()=>this.cb([{target,isIntersecting:true,intersectionRatio:1}]))}unobserve(){}disconnect(){}};
 Object.defineProperty(w.HTMLElement.prototype,'offsetWidth',{get(){return this.tagName==='BUTTON'?180:300}});
 Object.defineProperty(w.HTMLElement.prototype,'offsetHeight',{get(){return this.tagName==='BUTTON'?48:200}});
 w.HTMLElement.prototype.getBoundingClientRect=function(){return {left:0,top:0,right:this.offsetWidth,bottom:this.offsetHeight,x:0,y:0,width:this.offsetWidth,height:this.offsetHeight,toJSON(){return this}}};
 w.addEventListener('error',e=>errors.push(e.error?.message||e.message));w.eval(bundle);await wait(180);
 const d=w.document,stage=()=>d.querySelector('#stage');
 const click=el=>{assert.ok(el,'click target');el.dispatchEvent(new w.MouseEvent('click',{bubbles:true,cancelable:true}))};
 const button=text=>[...stage().querySelectorAll('button')].find(e=>e.textContent.trim()===text);
 const event=(el,type,options={})=>el.dispatchEvent(new w.MouseEvent(type,{bubbles:true,cancelable:true,...options}));
 return {w,d,dom,errors,stage,click,button,event};
}
const results=[];
for(const entry of catalog){
 const key=entry.id.replace('animata-',''),x=await open(key),{d,w,click,button,event,stage}=x;
 try{
  assert.equal(stage().dataset.case,key);assert.ok(stage().children.length,'rendered official component');
  if(key==='avatars'){assert.equal(stage().querySelectorAll('img').length,4);event(stage().querySelector('img'),'mouseover');assert.match(stage().textContent,/产品设计/)}
  if(key==='hover-icons'){assert.equal(stage().querySelectorAll('svg').length,0);event(stage().querySelector('.group\\/icon'),'mouseover');await wait(80);assert.equal(stage().querySelectorAll('svg').length,1);event(stage().querySelector('.group\\/icon'),'mouseout',{relatedTarget:d.body});await wait(400);assert.equal(stage().querySelectorAll('svg').length,0);stage().querySelector('.brand-target').focus();await wait(80);assert.equal(stage().querySelectorAll('svg').length,1)}
  if(key==='flip-card'||key==='comment'){const target=stage().querySelector('.interaction-surface');click(target);await wait(30);assert.equal(target.getAttribute('aria-pressed'),'true');click(target);await wait(30);assert.equal(target.getAttribute('aria-pressed'),'false')}
  if(key==='fluid-tabs'||key==='shift-tabs'){const tabs=stage().querySelectorAll('[role=tab]');assert.equal(tabs.length,3);click(tabs[1]);await wait(60);assert.equal(tabs[1].getAttribute('aria-selected'),'true');assert.equal(stage().querySelector('[role=tabpanel]').textContent,'内容');tabs[1].focus();tabs[1].dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));await wait(30);assert.equal(d.activeElement,tabs[2]);tabs[2].dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));await wait(40);assert.equal(tabs[2].getAttribute('aria-selected'),'true')}
  if(key==='toggle'){const input=stage().querySelector('input');assert.equal(input.checked,false);click(input);await wait(40);assert.equal(input.checked,true);assert.match(stage().textContent,/已开启/)}
  if(key==='follow'){click(button('＋ 关注'));await wait(400);assert.match(stage().textContent,/已关注/);click(button('✓ 已关注'));await wait(400);assert.match(stage().textContent,/＋ 关注/)}
  if(key==='status'){click(button('添加项目'));await wait(240);assert.equal(stage().querySelector('button').disabled,true);assert.ok(stage().querySelector('.animate-spin'));await wait(1550);assert.match(stage().textContent,/已添加/);await wait(1500);assert.equal(stage().querySelector('button').disabled,false);assert.match(stage().textContent,/添加项目/)}
  if(key==='swipe'){click(stage().querySelector('button'));await wait(30);assert.match(stage().textContent,/已准备/)}
  if(key==='slide-arrow'){click(stage().querySelector('button'));await wait(30);assert.match(stage().textContent,/已继续/)}
  if(key==='ripple'){const b=stage().querySelector('button');event(b,'mouseover',{clientX:80,clientY:15});assert.ok(stage().querySelector('.ripple-enter'));assert.equal(stage().querySelector('.ripple').style.width,'360px');event(b,'mousemove',{clientX:120,clientY:20});assert.equal(stage().querySelector('.ripple').style.left,'-60px');event(b,'mouseout',{relatedTarget:d.body});assert.ok(stage().querySelector('.ripple-leave'));click(b);await wait(30);assert.match(stage().textContent,/已选择/)}
  if(key==='press'){const b=stage().querySelector('button');event(b,'mousedown');event(b,'mouseup');assert.match(b.className,/active:border-t-4/);assert.equal(b.textContent.trim(),'按住体验')}
  if(key==='disclose'){const img=stage().querySelector('img');assert.equal(stage().querySelectorAll('.animate-out').length,0);img.dispatchEvent(new w.Event('load'));await wait(40);assert.equal(stage().querySelectorAll('.animate-out').length,2)}
  if(key==='images-reveal'){assert.equal(stage().querySelectorAll('img').length,5);event(stage().querySelector('img'),'mouseover');await wait(50)}
  if(key==='spinner'){click(button('暂停'));await wait(30);assert.ok(stage().querySelector('.paused'));click(button('继续'));await wait(30);assert.ok(!stage().querySelector('.paused'))}
  if(key==='counter'){await wait(350);const before=stage().querySelector('span.tabular-nums').textContent;click(button('增加 120'));await wait(400);assert.notEqual(stage().querySelector('span.tabular-nums').textContent,before);assert.ok(Number(stage().querySelector('span.tabular-nums').textContent.replaceAll(',',''))>0)}
  if(key==='timeline'){const targets=stage().querySelectorAll('[role=button]');event(targets[2],'mouseover');await wait(30);assert.match(stage().innerHTML,/scaleY\(1\)/);click(targets[1]);await wait(30);assert.equal(stage().querySelector('output').textContent,'设计评审')}
  if(key==='shopping'){const target=stage().querySelector('[role=checkbox]');assert.equal(target.getAttribute('aria-checked'),'false');click(target);await wait(30);assert.equal(target.getAttribute('aria-checked'),'true')}
  if(key==='calendar'){assert.match(stage().textContent,/设计评审/);click(button('后一天'));await wait(30);assert.match(stage().textContent,/同步进度/);assert.equal(stage().querySelectorAll('li').length,2);click(button('前一天'));await wait(30);assert.match(stage().textContent,/设计评审/)}
  if(key==='speed-dial'){click(stage().querySelector('[aria-haspopup=menu]'));await wait(30);assert.equal(stage().querySelectorAll('[role=menuitem]').length,3);assert.equal(d.activeElement,stage().querySelector('[role=menuitem]'));click(stage().querySelector('[role=menuitem]'));await wait(30);assert.equal(stage().querySelector('[role=menu]'),null);assert.match(stage().textContent,/已收藏/);click(stage().querySelector('[aria-haspopup=menu]'));await wait(30);stage().querySelector('[role=menuitem]').dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));await wait(30);assert.equal(stage().querySelector('[role=menu]'),null)}
  if(key==='progress'){await wait(300);assert.equal(stage().querySelector('.group\\/progress').firstElementChild.children.length,75);const before=[...stage().querySelector('.group\\/progress').firstElementChild.children].filter(el=>el.className.includes('bg-primary')).length;click(button('推进'));await wait(50);const after=[...stage().querySelector('.group\\/progress').firstElementChild.children].filter(el=>el.className.includes('bg-primary')).length;assert.ok(after>before);assert.match(stage().textContent,/50%/)}
  for(const img of stage().querySelectorAll('img')){assert.ok(!/^https?:/.test(img.getAttribute('src')),'image is local');await access(img.getAttribute('src'))}
  const oldStage=stage();click(d.querySelector('.reset'));await wait(70);assert.notEqual(stage(),oldStage,'reset remounts component');
  assert.equal(x.errors.length,0,x.errors.join('\n'));
  results.push({key,pass:true,domInteraction:true,reset:true,errors:x.errors});
 }catch(e){results.push({key,pass:false,error:e.message,errors:x.errors})}
 x.dom.window.close();
}
const manifest=JSON.parse(await readFile('source-manifest.json','utf8'));
for(const source of manifest.files){const bytes=await readFile(source.path);assert.equal(createHash('sha256').update(bytes).digest('hex'),source.sha256)}
assert.ok(!bundle.includes('https://images.unsplash.com/'),'no remote demo images in runtime bundle');
const categories=['头像','徽标','日历','卡片','图片轮播','评论','描述列表','图片','列表','折叠面板','空状态','气泡卡片','抽屉','导航','加载','状态反馈','点击切换','悬停','交互','数值显示','表格'];
assert.equal(new Set(catalog.map(x=>x.id)).size,catalog.length);for(const entry of catalog)assert.ok(categories.includes(entry.category));
const report={testedOn:'2026-12-02',environment:'JSDOM; real React/Motion bundle; mocked dimensions and IntersectionObserver. CSS visual states require human browser review.',results,sourceHashesVerified:manifest.files.length,localImageRuntime:true,allowedCategories:true,passed:results.filter(x=>x.pass).length,total:results.length};
await writeFile('smoke-results.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
if(results.some(x=>!x.pass))process.exitCode=1;
