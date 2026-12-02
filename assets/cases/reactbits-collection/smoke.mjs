import {createRequire} from 'node:module';
import {readFile,writeFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const {JSDOM,VirtualConsole}=require(process.env.REACTBITS_JSDOM||'/tmp/content-example-check/node_modules/jsdom/lib/api.js');
const bundle=await readFile(new URL('./app.bundle.js',import.meta.url),'utf8');
const catalog=JSON.parse(await readFile(new URL('./catalog.json',import.meta.url),'utf8'));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const results=[];
for(const item of catalog){
 const slug=item.id.slice(3);const errors=[];let canvasDraws=0,networkCalls=0;
 const vc=new VirtualConsole();vc.on('jsdomError',error=>errors.push(error.message));vc.on('error',(...args)=>errors.push(args.map(String).join(' ')));
 const dom=new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>',{url:`http://localhost/reactbits-collection/index.html#${slug}`,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc});
 const w=dom.window,d=w.document;
 w.matchMedia=query=>({matches:false,media:query,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){}});
 w.ResizeObserver=class{constructor(cb){this.cb=cb}observe(target){this.cb([{target,contentRect:target.getBoundingClientRect()}])}unobserve(){}disconnect(){}};
 w.IntersectionObserver=class{constructor(cb){this.cb=cb}observe(target){this.cb([{target,isIntersecting:true,intersectionRatio:1}])}unobserve(){}disconnect(){}};
 w.CSS={supports:()=>false,escape:value=>String(value)};
 w.Path2D=class{rect(){}roundRect(){}arc(){}moveTo(){}lineTo(){}closePath(){}};
 w.fetch=()=>{networkCalls++;throw Error('Unexpected network request')};
 w.Element.prototype.getBoundingClientRect=function(){let width=400,height=240;if(this.matches?.('.line-sidebar__item'))height=40;if(this.matches?.('button')){width=100;height=40}if(this.matches?.('.stack')){width=320;height=270}return {x:0,y:0,left:0,top:0,right:width,bottom:height,width,height,toJSON(){return this}}};
 for(const name of ['clientWidth','offsetWidth'])Object.defineProperty(w.HTMLElement.prototype,name,{get(){return this===d.documentElement?800:this.getBoundingClientRect().width}});
 for(const name of ['clientHeight','offsetHeight','scrollHeight'])Object.defineProperty(w.HTMLElement.prototype,name,{get(){return this.getBoundingClientRect().height}});
 w.HTMLElement.prototype.setPointerCapture=function(){};w.HTMLElement.prototype.releasePointerCapture=function(){};w.HTMLElement.prototype.hasPointerCapture=()=>false;
 w.Element.prototype.getAnimations=()=>[];
 w.Element.prototype.animate=function(frames,opts={}){let timer,resolve;const obj={currentTime:0,playState:'running',effect:{getComputedTiming:()=>({progress:0})},finished:new Promise(r=>resolve=r),cancel(){clearTimeout(timer);this.playState='idle'},pause(){clearTimeout(timer);this.playState='paused'},play(){this.playState='running'},finish(){clearTimeout(timer);this.playState='finished';this.onfinish?.();resolve(this)},addEventListener(){},removeEventListener(){}};timer=w.setTimeout(()=>obj.finish(),Number(opts.duration)||0);return obj};
 const ctx={clearRect(){},fillRect(){canvasDraws++},getImageData(){return {data:[23,123,158,255]}},fill(){canvasDraws++},save(){},restore(){},setTransform(){},scale(){},beginPath(){},moveTo(){},lineTo(){},quadraticCurveTo(){},arc(){},closePath(){},stroke(){canvasDraws++},rect(){},clip(){},drawImage(){},translate(){},rotate(){},get fillStyle(){return '#177b9e'},set fillStyle(v){},globalAlpha:1};
 w.HTMLCanvasElement.prototype.getContext=type=>type==='2d'?ctx:null;
 w.addEventListener('error',e=>errors.push(e.error?.stack||e.message));
 const click=element=>{assert.ok(element,'Click target exists');element.dispatchEvent(new w.MouseEvent('click',{bubbles:true,button:0}))};
 const event=(element,type,data={})=>{assert.ok(element,`${type} target exists`);const e=new w.Event(type,{bubbles:true,cancelable:true});for(const[k,v]of Object.entries(data))Object.defineProperty(e,k,{value:v});element.dispatchEvent(e)};
 const text=()=>d.body.textContent;
 const button=label=>[...d.querySelectorAll('button')].find(e=>e.textContent.trim()===label);
 const check=()=>assert.equal(errors.length,0,errors.join('\n'));
 let detail='';
 try{
  w.eval(bundle);await sleep(120);check();assert.ok(d.querySelector(`main[data-demo="${slug}"]`));assert.ok(text().includes(item.title));
  const externalImages=[...d.images].filter(img=>/^https?:/.test(img.getAttribute('src')||''));assert.equal(externalImages.length,0,'All used images are local');
  switch(slug){
   case 'count-up':await sleep(1650);assert.ok(text().includes('12,840'));detail='数字到达 12,840';break;
   case 'counter':click(button('＋ 125'));await sleep(180);assert.ok(d.querySelector('[aria-label="1,405"]')||text().includes('1,405'));detail='增加后可访问数值更新为 1,405';break;
   case 'stepper':click(button('下一步'));await sleep(150);assert.ok(text().includes('选择展示方式'));click(button('下一步'));await sleep(150);click(button('完成'));await sleep(150);assert.ok(text().includes('配置完成'));detail='三步推进及完成状态';break;
   case 'dock':click(d.querySelector('button[aria-label="文档"]'));await sleep(60);assert.ok(text().includes('已切换到文档'));detail='点击入口更新选中内容';break;
   case 'pill-nav':if(!button('项目')){click(d.querySelector('[aria-label="Open menu"]'));await sleep(120)}click(button('项目'));await sleep(70);assert.ok(text().includes('当前页面：项目'));detail='标签点击更新当前页';break;
   case 'line-sidebar':click([...d.querySelectorAll('.line-sidebar__item')][2]);await sleep(70);assert.ok(text().includes('当前页面：使用记录'));assert.equal(d.querySelectorAll('.line-sidebar__item')[2].getAttribute('aria-current'),'true');detail='侧栏当前条目更新';break;
   case 'spotlight-card':click(button('查看详情 →'));await sleep(70);assert.ok(text().includes('已打开团队资料'));event(w,'pointermove',{clientX:180,clientY:100});detail='卡片操作反馈；光斑视觉待真实浏览器确认';break;
   case 'stack':event(d.querySelector('.stack'),'keydown',{key:'ArrowRight'});await sleep(180);assert.ok(text().includes('当前图像：海岸'));detail='方向键切换前景卡片';break;
   case 'carousel':click(d.querySelector('[aria-label="Next slide"]'));await sleep(150);assert.ok(text().includes('第 2 / 4 张'));assert.equal(d.querySelector('[data-current="true"]').getAttribute('aria-label'),'2 of 4');detail='下一张与当前索引同步';break;
   case 'tilted-card':event(d.querySelector('figure'),'pointerenter',{clientX:280,clientY:120,pointerType:'mouse'});event(d.querySelector('figure'),'pointermove',{clientX:280,clientY:120,pointerType:'mouse'});await sleep(150);assert.ok(d.querySelector('.tilted-card-figure')||d.querySelector('figure'));detail='图片/跟随结构挂载；透视视觉未渲染验证';break;
   case 'pixel-transition':click(d.querySelector('.pixelated-image-card'));await sleep(650);assert.ok(text().includes('当前图像：海岸'));assert.ok(canvasDraws>0);detail='点击换图回调、可见内容切换、Canvas绘制调用（绘制桩，非像素渲染）';break;
   case 'click-spark':click(d.querySelector('.spark-demo button'));await sleep(80);assert.ok(text().includes('点击体验 1'));assert.ok(d.querySelector('.spark-demo canvas'));assert.ok(canvasDraws>0);detail='点击计数、Canvas火花节点与绘制调用（绘制桩，非像素渲染）';break;
   case 'magnet':click(button('打开项目 →'));await sleep(70);assert.ok(text().includes('已打开项目'));detail='磁吸包装与按钮事件，运动视觉待真实浏览器';break;
   case 'accordion-gallery':event(d.querySelectorAll('.ag-panel')[1],'focusin');await sleep(120);assert.ok(d.images.length===4);assert.equal(d.querySelectorAll('.ag-panel')[1].getAttribute('aria-current'),'true');detail='聚焦改变展开项与当前语义；尺寸展开视觉未渲染验证';break;
   case 'hold-button':event(d.querySelector('.hold-button'),'keydown',{key:' '});await sleep(1250);assert.ok(text().includes('操作已确认'));assert.equal(d.querySelector('.hold-button').dataset.phase,'done');detail='键盘按住完成后确认回调';break;
   case 'rubber-segment':event(button('月'),'pointerdown',{button:0,pointerId:1,clientX:250});event(button('月'),'pointerup',{button:0,pointerId:1,clientX:250});await sleep(80);assert.ok(text().includes('近一月'));detail='分段选中与结果同步';break;
   case 'spring-check':click(d.querySelector('input[type="checkbox"]')||d.querySelector('[role="checkbox"]'));await sleep(100);assert.ok(d.querySelector('input:checked')||d.querySelector('[aria-checked="true"]'));detail='复选状态与清单回调';break;
   case 'squish-switch':click(d.querySelector('[role="switch"]'));await sleep(100);assert.equal(d.querySelector('[role="switch"]').getAttribute('aria-checked'),'true');assert.ok(text().includes('项目提醒已开启'));detail='开关语义与状态文本同步';break;
   case 'status-mark':click(button('完成'));await sleep(100);assert.ok(text().includes('处理完成'));click(button('失败'));await sleep(100);assert.ok(text().includes('处理失败'));detail='完成/失败状态与标签更新';break;
   case 'swipe-toast':click(button('显示通知'));await sleep(150);assert.ok(text().includes('项目已保存'));click(button('查看'));await sleep(80);assert.ok(text().includes('已打开保存记录'));detail='通知显示与操作回调；倒计时Web Animations使用桩';break;
  }
  check();assert.equal(networkCalls,0);click(d.querySelector('.reset'));await sleep(80);check();results.push({id:item.id,pass:true,detail,networkCalls,canvasDraws});
 }catch(e){results.push({id:item.id,pass:false,error:e.message,errors,html:d.body.innerHTML.slice(0,2200)});console.error(item.id,e.message)}finally{w.close()}
}
const report={checkedOn:'2026-12-02',method:'真实 app.bundle.js 在 JSDOM 运行。Resize/Intersection/尺寸、Web Animations、Canvas API 使用测试桩；未启动浏览器自动化。',scope:'验证路由、DOM状态、点击/键盘事件、回调和重置。Canvas只验证绘制调用与换图时序，不能据此判定真实像素、布局、拖拽手感或光照。',passed:results.filter(r=>r.pass).length,total:results.length,results};await writeFile(new URL('./qa-results.json',import.meta.url),JSON.stringify(report,null,2)+'\n');console.log(`${report.passed}/${report.total} bundle DOM checks passed`);if(report.passed!==report.total)process.exitCode=1;
