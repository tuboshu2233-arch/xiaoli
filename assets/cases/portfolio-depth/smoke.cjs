/* Deterministic DOM and geometry checks; this is not visual browser QA. */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const directory = __dirname;
const html = fs.readFileSync(path.join(directory,'index.html'),'utf8');
const source = fs.readFileSync(path.join(directory,'demo.js'),'utf8');
const css = fs.readFileSync(path.join(directory,'style.css'),'utf8');
const checks=[];
function setup(width=1280,height=780,reduced=false) {
  const dom=new JSDOM(html,{url:'http://local.test/assets/cases/portfolio-depth/index.html',runScripts:'outside-only',pretendToBeVisual:true});
  const w=dom.window,queue=[];
  Object.defineProperty(w,'innerWidth',{value:width,writable:true});
  Object.defineProperty(w,'innerHeight',{value:height,writable:true});
  w.matchMedia=()=>({matches:reduced,addEventListener(){}});
  w.requestAnimationFrame=callback=>{queue.push(callback);return queue.length;};
  w.cancelAnimationFrame=()=>{};
  const scene=w.document.getElementById('scene');
  scene.getBoundingClientRect=()=>({left:0,top:height*.31,width:w.innerWidth,height:w.innerHeight*.69-47,right:w.innerWidth,bottom:w.innerHeight-47});
  w.eval(source);
  const drain=()=>{let count=0;while(queue.length && count++<300)queue.shift()(count*16);assert(count<300,'animation must settle');};
  const dispatch=(node,type,values={})=>{const event=new w.Event(type,{bubbles:true,cancelable:true});Object.entries(values).forEach(([key,value])=>Object.defineProperty(event,key,{value}));node.dispatchEvent(event);return event;};
  drain();return {w,scene,drain,dispatch,api:w.portfolioDepth,doc:w.document};
}
function check(name,fn) {fn();checks.push({name,status:'passed'});}
const app=setup();const {doc,w,scene,api,drain,dispatch}=app;
check('removed masthead leaves no header or homeLink and initializes safely',()=>{
  assert(!doc.querySelector('.masthead'));assert(!doc.querySelector('header'));assert(!doc.getElementById('homeLink'));
  assert(!doc.body.textContent.includes('INDEPENDENT VISUAL COLLECTION'));assert(api);assert.equal(api.count,14);
  assert(!source.includes("$('homeLink')"));assert(!css.includes('.masthead'));assert(doc.querySelector('.homepage').firstElementChild.classList.contains('title-block'));
});
check('motion and reset controls remain functional accessible footer utilities',()=>{
  const motion=doc.getElementById('motionToggle'),reset=doc.getElementById('reset');
  assert(motion.closest('.scene-footer'));assert(reset.closest('.scene-footer'));assert.equal(motion.type,'button');assert.equal(reset.type,'button');
  assert.equal(motion.getAttribute('aria-pressed'),'false');motion.click();drain();assert.equal(motion.getAttribute('aria-pressed'),'true');assert(api.getState().reduced);
  motion.click();drain();assert.equal(motion.getAttribute('aria-pressed'),'false');assert(!api.getState().reduced);
  doc.getElementById('next').click();drain();assert.equal(api.getState().selected,1);reset.click();drain();assert.equal(api.getState().selected,0);
});
check('14 semantic poster buttons with valid local image paths',()=>{
  assert.equal(doc.querySelectorAll('.poster-card').length,14);
  for(const card of doc.querySelectorAll('.poster-card')){assert(card.getAttribute('aria-label'));assert(fs.existsSync(path.resolve(directory,card.querySelector('img').getAttribute('src'))));}
});
check('continuous orbit, finite transforms, front/back stacking exchange',()=>{
  for(const offset of [-140.5,-14,0,3.25,7,14,140.5])for(let index=0;index<api.count;index++){
    const p=api.getPose(index,offset);for(const value of Object.values(p))assert(Number.isFinite(value));assert(p.scale>0);assert(p.depth>=0 && p.depth<=1);
  }
  assert(api.getPose(0,0).z>api.getPose(7,0).z);
  assert(api.getPose(0,7).z<api.getPose(7,7).z);
  assert(Math.abs(api.getPose(2,0).x-api.getPose(2,14).x)<.0001);
});
check('hover lifts the actual card, raises stacking and reveals cursor hint',()=>{
  const card=doc.querySelector('[data-index="2"]'),before=api.getPose(2);
  dispatch(card,'pointerenter',{pointerType:'mouse'});drain();const after=api.getPose(2);
  assert(after.y<before.y);assert(after.scale>before.scale);assert.equal(card.style.zIndex,'200');assert(doc.getElementById('sceneCursor').classList.contains('is-viewing'));
  dispatch(card,'pointerleave');drain();assert(!doc.getElementById('sceneCursor').classList.contains('is-viewing'));
});
check('wheel changes orbit and prevents vertical page scrolling in scene',()=>{
  const event=new w.WheelEvent('wheel',{deltaY:120,bubbles:true,cancelable:true});scene.dispatchEvent(event);drain();assert(event.defaultPrevented);assert(api.getState().offset>0);
});
check('drag changes orbit and suppresses accidental card opening',()=>{
  api.reset();dispatch(scene,'pointerdown',{button:0,pointerType:'mouse',pointerId:1,clientX:600});
  dispatch(scene,'pointermove',{pointerType:'mouse',pointerId:1,clientX:390,clientY:400});assert(api.getState().dragging);
  dispatch(scene,'pointerup',{pointerId:1});drain();assert(api.getState().offset>0);assert(!api.getState().dragging);
  doc.querySelector('.poster-card').click();assert(!doc.getElementById('viewer').open);
});
check('reset, directional navigation and stage keyboard shortcut',()=>{
  doc.getElementById('reset').click();drain();assert.equal(api.getState().offset,0);
  dispatch(scene,'keydown',{key:'ArrowRight'});drain();assert.equal(api.getState().selected,1);
  dispatch(scene,'keydown',{key:'Home'});drain();assert.equal(api.getState().selected,0);
  doc.getElementById('next').click();drain();assert.equal(api.getState().selected,1);
  doc.getElementById('previous').click();drain();assert.equal(api.getState().selected,0);
  dispatch(scene,'keydown',{key:'Enter'});assert(doc.getElementById('viewer').open);assert.equal(doc.getElementById('viewerTitle').textContent,'NIGHT STUDY');
});
check('viewer navigation does not race orbit interpolation; close restores focus',()=>{
  doc.getElementById('viewerNext').click();doc.getElementById('viewerNext').click();
  assert.equal(doc.getElementById('viewerTitle').textContent,'AFTER HOURS');drain();
  doc.getElementById('viewerNext').click();assert.equal(doc.getElementById('viewerTitle').textContent,'THE QUIET ISSUE');
  dispatch(doc.getElementById('viewer'),'keydown',{key:'ArrowLeft'});assert.equal(doc.getElementById('viewerTitle').textContent,'AFTER HOURS');
  dispatch(doc.getElementById('viewer'),'keydown',{key:'Escape'});assert(!doc.getElementById('viewer').open);assert.equal(doc.activeElement,scene);drain();
});
check('a real poster click opens matching local artwork and closes',()=>{
  api.reset();const card=doc.querySelector('[data-index="4"]');card.click();
  assert(doc.getElementById('viewer').open);assert.equal(doc.getElementById('viewerTitle').textContent,'BLUE DISTANCE');assert(doc.getElementById('viewerArt').querySelector('img').getAttribute('src').includes('blue.webp'));
  doc.getElementById('closeViewer').click();assert(!doc.getElementById('viewer').open);assert.equal(doc.activeElement,card);drain();
});
check('arrow navigation on focused posters moves focus together with selection',()=>{
  const card=doc.querySelector('[data-index="4"]');card.focus();drain();
  dispatch(card,'keydown',{key:'ArrowRight'});drain();assert.equal(doc.activeElement.dataset.index,'5');assert.equal(api.getState().selected,5);
  dispatch(doc.activeElement,'keydown',{key:'Home'});drain();assert.equal(doc.activeElement,scene);assert.equal(api.getState().selected,0);
});
check('reduced motion applies preference and can be toggled',()=>{
  const reduced=setup(390,844,true);assert(reduced.api.getState().reduced);
  reduced.doc.getElementById('next').click();reduced.drain();assert.equal(reduced.api.getState().offset,1);
  assert.equal(reduced.doc.documentElement.dataset.reducedMotion,'true');
  reduced.doc.getElementById('motionToggle').click();assert(!reduced.api.getState().reduced);reduced.w.close();
});
check('responsive geometry stays finite at phone/tablet/desktop widths',()=>{
  for(const [width,height] of [[320,640],[390,844],[768,1024],[960,540],[1440,900],[1920,1080]]){
    w.innerWidth=width;w.innerHeight=height;dispatch(w,'resize');drain();
    for(const card of doc.querySelectorAll('.poster-card')){assert(!card.style.transform.includes('NaN'));assert(!card.style.transform.includes('Infinity'));}
    const front=api.getPose(0,0);assert(front.scale>=.9);assert(front.x>-300 && front.x<width);
  }
});
check('catalog is standalone, honest about local implementation, and contains no private source paths',()=>{
  const catalog=JSON.parse(fs.readFileSync(path.join(directory,'catalog.json'),'utf8'));assert.equal(catalog.length,1);assert.equal(catalog[0].id,'portfolio-depth-home');assert.equal(catalog[0].category,'首页');assert.equal(catalog[0].kind,'embed');assert(catalog[0].note.includes('本地补充交互'));
  for(const filename of ['index.html','demo.js','style.css','catalog.json'])assert(!fs.readFileSync(path.join(directory,filename),'utf8').includes('/Users/'));
});
w.close();
const result={checkedOn:'2026-12-03',testType:'jsdom DOM events and deterministic geometry; not browser rendering',passed:checks.length,checks,visualQA:'blocked: no new browser-rendered evidence; browser verification coordinated separately'};
if(!process.argv.includes('--no-write'))fs.writeFileSync(path.join(directory,'smoke-results.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(result,null,2));
