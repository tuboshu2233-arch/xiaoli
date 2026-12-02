const assert=require('node:assert/strict'), fs=require('node:fs'), vm=require('node:vm');
const {JSDOM}=require('jsdom');
const dir=process.argv[2] || require('node:path').resolve(__dirname,'../../assets/cases/portfolio-book'), css=fs.readFileSync(dir+'/styles.css','utf8');
const scope={};scope.globalThis=scope;vm.runInNewContext(fs.readFileSync(dir+'/book-geometry.js','utf8'),scope);
const {fitBook,paperCurve}=scope.BookGeometry;
const siteRules=[...css.matchAll(/\.site\{([^}]+)\}/g)].map(m=>m[1]);
assert.ok(siteRules[0].includes('min-height:320px') && siteRules[0].includes('height:100svh'));
assert.ok(!siteRules.some(rule=>/min-height:(430|500)px/.test(rule)),'normal 440px iframe is never forced taller');
assert.ok(css.includes('.stage{position:relative;display:flex;justify-content:center;align-items:center;flex:1;min-height:0;'));
assert.ok(css.includes('perspective-origin:50% 50%'));
function fixture(vw,vh){
 const mobile=vw<=720,phone=vw<=460,wide=vw>=1600;
 const top=mobile?20:wide?30:24,side=mobile?18:wide?44:32;
 const title=phone?.116*vw:mobile?.083*vw:Math.max(46,Math.min(.081*vw,126));
 const label=mobile?7*1.2+10:9*1.2+7;
 const note=phone?0:mobile?6*1.7*2+10+5*1.7+2:9*1.6*2+14+8*1.6+2;
 const header=Math.max(label+title*.82,note)+(mobile?16:17)+1;
 const bar=phone?60:mobile?55:58;
 const stageHeight=Math.max(vh,320)-top-header-bar;
 const stageWidth=vw-2*side;
 return {vw,vh,top,header,bar,stageHeight,stageWidth,paddingX:mobile?36:80,paddingY:mobile?44:43,maxWidth:wide?1140:990};
}
const dom=new JSDOM(fs.readFileSync(dir+'/index.html','utf8'),{runScripts:'outside-only',pretendToBeVisual:true});
const w=dom.window,stage=w.document.querySelector('.stage'),size=w.document.getElementById('bookSize');
let fixtureNow=fixture(800,440),observed;
w.matchMedia=()=>({matches:true,addEventListener(){},removeEventListener(){}});
w.ResizeObserver=class{constructor(cb){this.callback=cb;}observe(el){observed=el;}disconnect(){}};
stage.getBoundingClientRect=()=>({width:fixtureNow.stageWidth,height:fixtureNow.stageHeight});
size.getBoundingClientRect=()=>({width:parseFloat(size.style.width)||400,height:parseFloat(size.style.height)||244});
function applyFixture(f){fixtureNow=f;Object.defineProperty(w,'innerWidth',{value:f.vw,configurable:true});Object.defineProperty(w,'innerHeight',{value:f.vh,configurable:true});stage.style.paddingLeft=stage.style.paddingRight=f.paddingX/2+'px';stage.style.paddingTop=stage.style.paddingBottom=f.paddingY/2+'px';}
applyFixture(fixtureNow);w.eval(fs.readFileSync(dir+'/book-geometry.js','utf8'));w.eval(fs.readFileSync(dir+'/book.js','utf8'));
assert.equal(observed,stage,'ResizeObserver follows remaining stage space, not its book child');
const cases=[];for(const vw of [360,390,600,640,720,721,760,800,960,1200,1600])for(const vh of [320,440,480,520,590,760])cases.push(fixture(vw,vh));
for(const f of cases){
 const fit=fitBook(f.stageWidth,f.stageHeight,f);
 assert.ok(fit.width>0 && fit.height>0);
 assert.ok(fit.width<=fit.availableWidth+1e-8);
 assert.ok(fit.projectedHeight<=fit.availableHeight+1e-8,'full lifted-sheet envelope fits remaining stage height');
 const projectedHalf=fit.projectedHeight/2;
 for(let p=0;p<=100;p++){
  const curve=paperCurve(p/100,fit.width/2);const vertices=[...curve.segments,{x:curve.tip.x,z:curve.tip.z}];
  for(const vertex of vertices)for(const y of [-fit.height/2,fit.height/2]){
   const theta=5*Math.PI/180,localZ=vertex.z+4;
   const rotatedY=y*Math.cos(theta)-localZ*Math.sin(theta);
   const rotatedZ=y*Math.sin(theta)+localZ*Math.cos(theta);
   const projectedY=rotatedY*1800/(1800-rotatedZ);
   assert.ok(Math.abs(projectedY)<=projectedHalf+12,'paper stays inside stage safety allowance throughout turn');
  }
 }
 applyFixture(f);w.dispatchEvent(new w.Event('resize'));
 const state=w.portfolioBook.getState();
 assert.ok(Math.abs(state.pageWidth-fit.width/2)<1e-7 && Math.abs(state.pageHeight-fit.height)<1e-7,'real DOM resize uses stage fit');
 assert.ok(Math.abs(parseFloat(size.style.width)-fit.width)<.001, JSON.stringify({f, expected:fit.width, style:size.style.width, state}));
 const stageTop=f.top+f.header, bookCenter=stageTop+f.stageHeight/2;
 const footerTop=Math.max(f.vh,320)-f.bar;
 assert.ok(bookCenter-projectedHalf>=stageTop-1e-8 && bookCenter+projectedHalf<=footerTop+1e-8,'book leaves header and reader bar visible');
 if(f.vh>=440)assert.ok(f.top+f.header+f.stageHeight+f.bar<=f.vh+1e-8,'all flex rows fit iframe without minimum-height overflow');
}
function pointer(type,x){const e=new w.Event(type,{bubbles:true,cancelable:true});Object.assign(e,{clientX:x,clientY:200,pointerId:7,button:0,isPrimary:true});w.document.getElementById('book').dispatchEvent(e);}
applyFixture(fixture(800,440));w.dispatchEvent(new w.Event('resize'));
pointer('pointerdown',700);pointer('pointermove',600);const before=w.portfolioBook.getState();assert.equal(before.phase,'dragging');assert.ok(before.progress>0);
applyFixture(fixture(640,480));w.dispatchEvent(new w.Event('resize'));const after=w.portfolioBook.getState();assert.equal(after.phase,'dragging');assert.equal(after.progress,before.progress);assert.notEqual(after.pageWidth,before.pageWidth);assert.equal(w.document.querySelectorAll('.paper-segment').length,28);pointer('pointercancel',600);assert.equal(w.portfolioBook.getState().phase,'idle');
w.portfolioBook.destroy();dom.window.close();
console.log('PASS: 66 viewport fixtures (360–1600 wide, 320–760 high), including 600/640/720/721/760/800 × 440–590; CSS minimum/flex contract, actual DOM resize/observer target, mid-drag iframe resizing, 101 turn positions and projected paper envelope per fixture; title/footer remain outside book area.');
