const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {JSDOM,VirtualConsole}=require('/tmp/content-example-check/node_modules/jsdom/lib/api.js');
const root=__dirname;
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const keys=['ring','dots','success','error','empty','badge','bell','toggle'];
(async()=>{
 const results=[];
 for(const key of keys){
  const errors=[];const vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
  const dom=await JSDOM.fromFile(path.join(root,'index.html'),{url:'file://'+path.join(root,'index.html')+'#'+key,resources:'usable',runScripts:'dangerously',pretendToBeVisual:true,virtualConsole:vc,beforeParse(window){window.matchMedia=()=>({matches:false});window.HTMLCanvasElement.prototype.getContext=()=>({fillRect(){},clearRect(){},measureText(t){return{width:t.length*10}},getImageData(){return{data:[0,0,0,0]}},putImageData(){},createImageData(){return[]},setTransform(){},drawImage(){},save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},closePath(){},stroke(){},translate(){},scale(){},rotate(){},arc(){},fill(){},transform(){},rect(){},clip(){}})}});
  for(let i=0;i<100&&!dom.window.__lottieDemo?.player?.isLoaded;i++)await delay(20);
  const w=dom.window,d=w.document,controller=w.__lottieDemo;assert(controller,'controller '+key);const player=controller.player;assert(player.isLoaded,'loaded '+key);assert(d.querySelector('svg'),'SVG '+key);assert.equal(errors.length,0,errors.join('\n'));
  player.pause();player.goToAndStop(0,true);const first=d.querySelector('.animation').innerHTML;player.goToAndStop(key==='toggle'?56:Math.floor(player.totalFrames*.65),true);const second=d.querySelector('.animation').innerHTML;assert.notEqual(first,second,'animated SVG frames '+key);
  d.getElementById('replay').click();assert(!player.isPaused,'replay '+key);d.getElementById('pause').click();assert(player.isPaused,'pause '+key);d.getElementById('pause').click();assert(!player.isPaused,'resume '+key);
  if(key==='toggle'){const stage=d.querySelector('.stage');assert.equal(stage.getAttribute('aria-checked'),'true');stage.click();assert.equal(stage.getAttribute('aria-checked'),'false');assert.equal(controller.on,false)}
  if(key==='bell'){const stage=d.querySelector('.stage');stage.dispatchEvent(new w.Event('pointerenter'));assert.equal(player.playDirection,1);assert.equal(controller.hovering,true);stage.dispatchEvent(new w.Event('pointerleave'));assert.equal(player.playDirection,-1);assert.equal(controller.hovering,false)}
  const loop=d.getElementById('loop');if(loop){loop.checked=!loop.checked;loop.dispatchEvent(new w.Event('change'));assert.equal(player.loop,loop.checked)}
  player.pause();player.goToAndStop(key==='toggle'?56:Math.floor(windowFrames(key)*.65),true);fs.mkdirSync(path.join(root,'qa'),{recursive:true});fs.writeFileSync(path.join(root,'qa',key+'.svg'),d.querySelector('.animation svg').outerHTML);results.push({id:key,passed:true,svgShapes:d.querySelectorAll('.animation path,.animation ellipse,.animation rect').length,sourceLayers:w.LOTTIE_ANIMATIONS[key].layers.length});dom.window.close();
 }
 function windowFrames(key){const data=JSON.parse(fs.readFileSync(path.join(root,'animations',key+'.json'),'utf8'));return data.op-data.ip}
 fs.writeFileSync(path.join(root,'smoke-results.json'),JSON.stringify({checkedOn:'2026-12-02',mode:'JSDOM using real local lottie-web SVG renderer',results},null,2)+'\n');console.log('Lottie: 8 loaded, frame changes, replay/pause/loop, hover reverse and click toggle passed.');
})().catch(e=>{console.error(e);process.exitCode=1});
