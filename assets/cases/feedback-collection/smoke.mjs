import {JSDOM,VirtualConsole} from 'jsdom';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const bundle=await readFile('app.bundle.js','utf8');
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function open(key){
 const errors=[],warnings=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));vc.on('error',(...args)=>errors.push(args.join(' ')));vc.on('warn',(...args)=>warnings.push(args.join(' ')));
 const dom=new JSDOM('<!doctype html><html lang="zh-CN"><body><div id="root"></div></body></html>',{url:'http://127.0.0.1:4317/assets/cases/feedback-collection/index.html#'+key,pretendToBeVisual:true,runScripts:'outside-only',virtualConsole:vc});
 const w=dom.window;
 w.matchMedia=query=>({matches:false,media:query,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){},dispatchEvent(){return true}});
 w.ResizeObserver=class {observe(){}unobserve(){}disconnect(){}};
 w.HTMLElement.prototype.scrollIntoView=function(){};w.scrollTo=()=>{};
 const computed=w.getComputedStyle.bind(w);w.getComputedStyle=el=>computed(el);
 Object.defineProperty(w.document.documentElement,'clientWidth',{value:900});Object.defineProperty(w.document.documentElement,'clientHeight',{value:700});
 Object.defineProperty(w.HTMLElement.prototype,'offsetWidth',{get(){return parseInt(this.style.width)||300}});Object.defineProperty(w.HTMLElement.prototype,'offsetHeight',{get(){return this.tagName==='BUTTON'?36:120}});
 w.HTMLElement.prototype.getBoundingClientRect=function(){return {x:30,y:60,left:30,top:60,right:30+this.offsetWidth,bottom:60+this.offsetHeight,width:this.offsetWidth,height:this.offsetHeight,toJSON(){return this}}};
 w.HTMLElement.prototype.getClientRects=function(){return [this.getBoundingClientRect()]};
 w.addEventListener('error',e=>errors.push(e.error?.message||e.message));w.eval(bundle);await pause(240);
 const click=el=>{assert.ok(el,'click target exists');el.dispatchEvent(new w.MouseEvent('click',{bubbles:true,cancelable:true}))};
 const button=text=>[...w.document.querySelectorAll('button')].find(el=>el.textContent.trim()===text);
 return {w,dom,errors,warnings,click,button};
}
const results=[];
for(const key of ['empty','popover','menu','tabs','notification','message','tour']){
 const x=await open(key),d=x.w.document;
 try{
  assert.ok(d.querySelector('h1')?.textContent);
  if(key==='empty'){const sw=d.querySelector('[role=switch]');assert.equal(sw.getAttribute('aria-checked'),'true');x.click(sw);await pause(120);assert.equal(sw.getAttribute('aria-checked'),'false');assert.ok(d.querySelector('.ant-empty'));}
  if(key==='popover'){x.click(x.button('Click me'));await pause(200);assert.ok(d.querySelector('.ant-popover'));assert.match(d.querySelector('.ant-popover').textContent,/Title/);}
  if(key==='menu'){assert.ok(!d.querySelector('.ant-menu-inline-collapsed'));x.click(d.querySelector('.demo-stage button'));await pause(200);assert.ok(d.querySelector('.ant-menu-inline-collapsed'));}
  if(key==='tabs'){assert.equal(d.querySelectorAll('[role=tab]').length,3);x.click(d.querySelector('.ant-tabs-nav-add'));await pause(120);assert.equal(d.querySelectorAll('[role=tab]').length,4);x.click(d.querySelector('.ant-tabs-tab-active .ant-tabs-tab-remove'));await pause(120);assert.equal(d.querySelectorAll('[role=tab]').length,3);}
  if(key==='notification'){x.click(x.button('Pause on hover'));await pause(180);assert.ok(d.querySelector('.ant-notification-notice'));assert.match(d.body.textContent,/Notification Title/);assert.ok(d.querySelector('.ant-notification-notice-progress'));}
  if(key==='message'){x.click(x.button('Display sequential messages'));await pause(150);assert.match(d.body.textContent,/Action in progress/);await pause(2800);assert.match(d.body.textContent,/Loading finished/);}
  if(key==='tour'){x.click(x.button('Begin Tour'));await pause(300);assert.ok(d.querySelector('.ant-tour'));assert.match(d.querySelector('.ant-tour-title').textContent,/Upload File/);assert.equal(d.querySelector('.ant-tour img').getAttribute('src'),'./media/tour.png');x.click(d.querySelector('.ant-tour .ant-btn-primary'));await pause(180);assert.match(d.querySelector('.ant-tour-title').textContent,/Save/);}
  const selectors={empty:'.ant-select',popover:'.ant-popover-container',menu:'.ant-menu-root',tabs:'.ant-tabs-tab-active',notification:'.ant-notification-notice',message:'.ant-message-notice-success',tour:'.ant-tour-section'};
  const surface=d.querySelector(selectors[key]);assert.ok(surface,'themed component surface exists');
  const background=x.w.getComputedStyle(surface).backgroundColor;
  const expected=['empty','menu','tabs'].includes(key)?'rgb(7, 26, 43)':'rgb(11, 34, 53)';
  assert.equal(background,expected,'deep-blue component/popup background');
  results.push({key,pass:true,themeSurface:background,errors:x.errors,warnings:x.warnings});
 }catch(e){results.push({key,pass:false,error:e.message,errors:x.errors,warnings:x.warnings});}
 x.dom.window.close();
}
console.log(JSON.stringify(results,null,2));
if(results.some(x=>!x.pass||x.errors.length))process.exitCode=1;
