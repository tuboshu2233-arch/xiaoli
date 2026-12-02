const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { JSDOM } = require('jsdom');
const dir = process.argv[2] || require('node:path').resolve(__dirname,'../../assets/cases/portfolio-book');
const scope = { globalThis: {} }; scope.globalThis = scope;
vm.runInNewContext(fs.readFileSync(dir + '/book-geometry.js', 'utf8'), scope);
const { paperCurve } = scope.BookGeometry;
for (let n = 0; n <= 1000; n++) {
  const p = n / 1000, w = 417;
  const curve = paperCurve(p, w);
  assert.equal(curve.segments.length, 28);
  let x = 0, z = 0, sum = 0;
  for (let i = 0; i < curve.segments.length; i++) {
    const s = curve.segments[i];
    assert.ok(Number.isFinite(s.angle + s.delta + s.x + s.z));
    assert.ok(Math.abs(s.x - x) < 1e-8 && Math.abs(s.z - z) < 1e-8);
    x += Math.cos(s.angle) * s.width; z -= Math.sin(s.angle) * s.width; sum += s.width;
    assert.ok(x >= -w - 1e-8 && x <= w + 1e-8 && z >= -1e-8 && z <= w + 1e-8, 'paper stays in physical envelope');
    if (i > 0) assert.ok(Math.abs(s.delta) <= 1.2 / 28 + 1e-8);
  }
  assert.ok(Math.abs(sum - w) < 1e-8, 'no stretched paper');
  assert.ok(Math.abs(x - curve.tip.x) < 1e-8 && Math.abs(z - curve.tip.z) < 1e-8);
}
assert.ok(Math.abs(paperCurve(0,417).tip.x - 417)<1e-8);
assert.ok(Math.abs(paperCurve(1,417).tip.x + 417)<1e-8);
const middle = paperCurve(.5,417);
assert.ok(middle.bend > 1 && middle.tip.z > 380);
assert.ok(middle.segments.some(s => s.angle > -Math.PI/2) && middle.segments.some(s => s.angle < -Math.PI/2), 'both faces visible at mid turn');
assert.equal(paperCurve(-9,417).progress, 0); assert.equal(paperCurve(9,417).progress, 1);
let previousTip = Infinity;
for (let n=0;n<=1000;n++) { const tip=paperCurve(n/1000,417).tip.x; assert.ok(tip<=previousTip+1e-9, 'tip progresses continuously'); previousTip=tip; }
const dom = new JSDOM(fs.readFileSync(dir+'/index.html','utf8'), { runScripts:'outside-only', pretendToBeVisual:true, url:'https://local.example/book/' });
const { window:w } = dom;
let now=0, rafId=0, reduced=false, disconnected=false;
const frames=new Map(), motionCallbacks=[];
Object.defineProperty(w.performance,'now',{value:()=>now});
w.requestAnimationFrame = fn => { const id=++rafId; frames.set(id,fn); return id; };
w.cancelAnimationFrame = id => frames.delete(id);
w.matchMedia = () => ({get matches(){return reduced;},addEventListener:(name,fn)=>motionCallbacks.push(fn),removeEventListener:()=>{}});
w.ResizeObserver=class {observe(){} disconnect(){disconnected=true;}};
w.HTMLElement.prototype.setPointerCapture = function(){};
w.HTMLElement.prototype.releasePointerCapture = function(){};
const size=w.document.getElementById('bookSize'), book=w.document.getElementById('book');
let measuredWidth=800;
size.getBoundingClientRect=()=>({left:100,top:100,width:measuredWidth,height:measuredWidth/1.64});
book.getBoundingClientRect=()=>({left:100,top:100,width:measuredWidth,height:measuredWidth/1.64});
w.eval(fs.readFileSync(dir+'/book-geometry.js','utf8')); w.eval(fs.readFileSync(dir+'/book.js','utf8'));
function advance(ms=1200){const end=now+ms;while(now<end){now+=16;const pending=[...frames.values()];frames.clear();pending.forEach(fn=>fn(now));}}
function pointer(type,x,id=1){const e=new w.Event(type,{bubbles:true,cancelable:true});Object.assign(e,{clientX:x,clientY:250,pointerId:id,button:0,isPrimary:true});book.dispatchEvent(e);}
function key(key){w.document.dispatchEvent(new w.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));}
const state=()=>w.portfolioBook.getState();
assert.equal(state().spread,0); assert.equal(w.document.querySelector('.previous').disabled,true);
key('ArrowLeft'); assert.equal(state().phase,'idle');
pointer('pointerdown',850); assert.equal(state().phase,'dragging'); assert.equal(state().segments,28);
pointer('pointermove',650); assert.ok(Math.abs(state().progress-.3125)<1e-9); assert.ok(Number(book.dataset.bend)>0.8);
const transforms=[...book.querySelectorAll('.paper-segment')].map(el=>el.style.transform);
assert.ok(new Set(transforms).size>1,'paper is curved, not one rigid rotated card');
assert.equal(book.querySelectorAll('.paper-face.back').length,28);
pointer('pointermove',450); assert.equal(state().progress,.625); pointer('pointerup',450); advance(); assert.equal(state().spread,1); assert.equal(state().phase,'idle');
pointer('pointerdown',140); pointer('pointermove',200); assert.ok(state().progress>0); advance(240); pointer('pointerup',200); advance(); assert.equal(state().spread,1,'short slow drag returns to original page');
pointer('pointerdown',140); pointer('pointermove',600); pointer('pointerup',600); advance(); assert.equal(state().spread,0,'backward drag');
pointer('pointerdown',850); pointer('pointermove',1200); assert.equal(state().progress,0,'reverse drag clamps'); pointer('pointercancel',1200); advance(); assert.equal(state().spread,0);
pointer('pointerdown',850); pointer('pointermove',-1000); assert.equal(state().progress,1,'long drag clamps'); pointer('pointercancel',-1000); advance(); assert.equal(state().spread,0,'cancel is safe even beyond full turn');
w.document.querySelector('.next').click(); advance(); assert.equal(state().spread,1,'arrow control');
key('ArrowRight'); advance(); assert.equal(state().spread,2,'keyboard control');
w.document.querySelector('#pageNavigation [data-spread="4"]').click(); advance(2500); assert.equal(state().spread,4,'page numbers travel through actual turns');
key('ArrowRight'); assert.equal(state().phase,'idle'); assert.equal(w.document.querySelector('.next').disabled,true);
w.document.getElementById('contentsToggle').click(); assert.equal(w.document.getElementById('contentsPanel').hidden,false);
w.document.querySelector('#chapterLinks [data-spread="0"]').click(); advance(3500); assert.equal(state().spread,0,'directory jump'); assert.equal(w.document.getElementById('contentsPanel').hidden,true);
assert.equal(w.document.querySelectorAll('#rightPage .chapter-button').length,5);
w.document.querySelector('#rightPage [data-spread="2"]').click(); advance(2000); assert.equal(state().spread,2,'printed directory is interactive');
measuredWidth=360;w.dispatchEvent(new w.Event('resize'));assert.equal(state().pageWidth,180);assert.equal(size.style.getPropertyValue('--page-width'),'180px');
pointer('pointerdown',420);pointer('pointermove',260);assert.ok(state().progress>.5,'touch-scale gesture uses measured width');pointer('pointercancel',260);advance();
reduced=true;motionCallbacks.forEach(fn=>fn());key('Home');assert.equal(state().spread,0);assert.equal(state().phase,'idle');assert.equal(frames.size,0,'reduced motion has no animation frames');
key('End');assert.equal(state().spread,4);w.document.getElementById('replay').click();assert.equal(state().spread,0,'replay resets with reduced motion');
w.portfolioBook.destroy();assert.equal(disconnected,true);assert.equal(frames.size,0);key('ArrowRight');assert.equal(state().spread,0);assert.equal(state().destroyed,true);
console.log('PASS: 1001 curve samples; arc length, monotonic tip, envelope and dual faces; real DOM drag/reverse/cancel/clamp, buttons, keyboard, printed/external directory, pager, responsive resize, reduced motion, replay and cleanup.');
dom.window.close();
