(() => {
  'use strict';
  const photo = name => `../nouver-home/images/${name}.jpg`;
  const landscape = name => `../../generated/carousel-hd/${name}.webp`;
  const works = [
    {title:'Night Study',lines:['NIGHT','STUDY'],series:'01 / CITY PORTRAITS',year:'ISSUE 01',image:photo('night-coat'),style:'poster-bottom-heavy',sub:'A quiet moment in the city.',description:'城市夜色中的人像习作。保留原始竖向摄影比例，黑色刊物式标题作为画面的一部分。'},
    {title:'Soft Form',lines:['Soft','Form'],series:'02 / MATERIAL & MOTION',year:'VOL. 02',image:photo('white-gown'),style:'poster-ivory',sub:'SHAPE / LIGHT / MOVEMENT',description:'以留白和柔软轮廓呈现服装影像，照片来自本地高清 AI 素材。'},
    {title:'After Hours',lines:['AFTER','HOURS'],series:'03 / THE PORTRAIT SERIES',year:'ED. 2026',image:photo('velvet-portrait'),style:'poster-orange',sub:'Portraits in a different light.',description:'暖色人物照片与朱红色版面组合，以近景和刊物文字形成清晰层次。'},
    {title:'The Quiet Issue',lines:['THE QUIET','ISSUE'],series:'04 / EDITORIAL SERIES',year:'NO. 04',image:photo('lace-portrait'),style:'poster-band',sub:'STUDIES IN STILLNESS',description:'低饱和人像与顶部刊头组成的视觉封面。'},
    {title:'Blue Distance',lines:['BLUE','DISTANCE'],series:'05 / SOMEWHERE ELSE',year:'ARCHIVE',image:landscape('blue'),style:'poster-landscape',sub:'A place beyond the everyday.',description:'蓝色空间影像，使用原始横向照片的中央取景形成竖幅封面。'},
    {title:'Velvet Notes',lines:['Velvet','Notes'],series:'06 / LIGHT AFTER DARK',year:'2026',image:photo('velvet-portrait'),style:'poster-bordeaux',sub:'A VISUAL JOURNAL / 06',description:'暗红色天鹅绒、人像和衬线标题组成的编辑式封面。'},
    {title:'Still Life',lines:['STILL','LIFE'],series:'07 / OBJECT STUDIES',year:'NO. 07',image:photo('amber-perfume'),style:'poster-cream-type',sub:'A small collection of considered things.',description:'琥珀色香水静物习作，以较大留白和粗体标题呈现。'},
    {title:'Open Sky',lines:['OPEN','SKY'],series:'08 / A NEW PERSPECTIVE',year:'VOL. 08',image:landscape('sky'),style:'poster-landscape',sub:'Take a moment. Look up.',description:'开阔天空的摄影构图与紧凑字形，为后层卡片提供明亮轮廓。'},
    {title:'In Between',lines:['IN','BETWEEN'],series:'09 / FORM IN TRANSITION',year:'ED. 09',image:photo('satin-chain'),style:'poster-bottom-heavy',sub:'Details that stay with you.',description:'缎面与金属细节的影像封面。'},
    {title:'White Noise',lines:['WHITE','NOISE'],series:'10 / WINTER JOURNAL',year:'2026',image:landscape('snow'),style:'poster-cream-type',sub:'Places, textures, passing moments.',description:'冬日景观与纸白色文字区，作为空间里的另一种视觉节奏。'},
    {title:'Feather Light',lines:['Feather','Light'],series:'11 / FASHION OBSERVATIONS',year:'VOL. 11',image:photo('feather-gown'),style:'poster-editorial',sub:'THE SHAPE OF SOMETHING NEW',description:'羽毛服装的完整人物轮廓，以衬线刊物标题组织画面。'},
    {title:'Inner Space',lines:['INNER','SPACE'],series:'12 / A STUDY OF PLACE',year:'ISSUE 12',image:landscape('home'),style:'poster-band',sub:'ROOM FOR ANOTHER PERSPECTIVE',description:'居住空间照片与简短刊头组成的一张场景封面。'},
    {title:'Close Enough',lines:['CLOSE','ENOUGH'],series:'13 / PORTRAIT IN DETAIL',year:'NO. 13',image:photo('rain-lip'),style:'poster-bottom-heavy',sub:'Every detail tells a story.',description:'雨中近景肖像，以深色标题区保持可读性。'},
    {title:'Cloud Atlas',lines:['Cloud','Atlas'],series:'14 / THE EVERYDAY ARCHIVE',year:'VOL. 14',image:landscape('clouds'),style:'poster-editorial',sub:'LOOKING FOR A DIFFERENT VIEW',description:'云层与简洁的刊物文字，收束这一组视觉封面。'}
  ];
  const $ = id => document.getElementById(id);
  const scene = $('scene'), posters = $('posters'), cursor = $('sceneCursor'), viewer = $('viewer');
  const motionMedia = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : {matches:false};
  const state = {offset:0,target:0,hover:-1,focused:-1,selected:0,viewerIndex:0,pointerX:0,pointerY:0,drag:null,frame:0,lastAnnounced:-1,reduced:motionMedia.matches,manualMotion:false,suppressClickUntil:0,viewerReturn:null,emphasis:Array(works.length).fill(0),dimming:0};
  let bounds = {width:1000,height:400,cardWidth:228,cardHeight:321};
  const wrap = (n, max) => ((n % max) + max) % max;
  const escapeHTML = value => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function posterMarkup(work) {
    return `<article class="poster ${work.style}"><img src="${work.image}" alt="${escapeHTML(work.title)} 视觉影像" draggable="false"><div class="poster-top"><span>${work.series}</span><span>${work.year}</span></div><div class="poster-title">${work.lines.map(line => `<span>${line}</span>`).join('')}${!['poster-band','poster-bordeaux'].includes(work.style) ? `<small class="poster-sub">${work.sub}</small>` : ''}</div>${['poster-band','poster-bordeaux'].includes(work.style) ? `<small class="poster-sub">${work.sub}</small>` : ''}</article>`;
  }
  const cards = works.map((work,index) => {
    const card = document.createElement('button');
    card.type = 'button'; card.className = 'poster-card'; card.dataset.index = index;
    card.setAttribute('aria-label', `查看作品 ${index + 1}：${work.title}`);
    card.innerHTML = posterMarkup(work); posters.appendChild(card);
    card.addEventListener('pointerenter', event => {if(event.pointerType !== 'touch' && !state.drag?.moved){state.hover=index;cursor.classList.add('is-viewing');requestRender();}});
    card.addEventListener('pointerleave', () => {if(state.hover===index){state.hover=-1;cursor.classList.remove('is-viewing');requestRender();}});
    card.addEventListener('focus', () => {state.focused=index;nearestTurn(index);requestRender();});
    card.addEventListener('blur', () => {state.focused=-1;requestRender();});
    card.addEventListener('click', event => {if(performance.now()<state.suppressClickUntil){event.preventDefault();return;}openViewer(index,card);});
    return card;
  });
  function measure() {
    const rect=scene.getBoundingClientRect();
    const width=rect.width || scene.clientWidth || window.innerWidth || 1000;
    const height=rect.height || scene.clientHeight || Math.max(300,window.innerHeight*.6);
    const cardWidth=Math.min(268,Math.max(width<600 ? 158 : 174,width*.202),Math.max(130,window.innerHeight*.35));
    bounds={width,height,cardWidth,cardHeight:cardWidth*1.41};
    cards.forEach(card=>card.style.setProperty('--poster-width',`${cardWidth}px`));
    requestRender();
  }
  // A closed, continuously indexed ellipse: depth and stacking exchange together.
  function getPose(index,offset=state.offset) {
    const theta=(index-offset)*Math.PI*2/works.length;
    const depth=(Math.cos(theta)+1)/2;
    const radius=bounds.width*(bounds.width<600 ? .80 : .455);
    const active=index===(state.hover>=0 ? state.hover : state.focused);
    const emphasis=state.emphasis[index];
    const scale=(.43+.57*depth)*(1+emphasis*(state.reduced?.025:.11)-(1-emphasis)*state.dimming*.043);
    const x=bounds.width/2 + Math.sin(theta)*radius*(.62+.38*depth)-bounds.cardWidth/2+(state.reduced?0:state.pointerX*(.2+.8*depth));
    const scatter=Math.sin(index*2.37)*9;
    const baseline=bounds.height-bounds.cardHeight*.51;
    const rise=Math.min(146,bounds.height*.33);
    const y=baseline-(1-depth)*rise+scatter-bounds.cardHeight/2-emphasis*(state.reduced?0:Math.min(54,bounds.height*.13))+(state.reduced?0:state.pointerY*depth);
    const baseBrightness=.39+.61*depth;
    return {x,y,scale,depth,rotation:Math.sin(theta)*-3.3+Math.sin(index*4)*.8*(1-emphasis),z:active?200:Math.round(depth*100),brightness:baseBrightness+(1.08-baseBrightness)*emphasis,opacity:.52+.48*depth};
  }
  function render() {
    cards.forEach((card,index)=>{
      const p=getPose(index);
      card.style.transform=`translate3d(${p.x.toFixed(3)}px,${p.y.toFixed(3)}px,0) scale(${p.scale.toFixed(4)}) rotate(${p.rotation.toFixed(3)}deg)`;
      card.style.zIndex=p.z;card.style.filter=`brightness(${p.brightness.toFixed(3)})`;card.style.opacity=p.opacity.toFixed(3);
      card.classList.toggle('is-active',p.z===200);
      card.dataset.depth=p.depth.toFixed(4);
    });
    const selected=wrap(Math.round(state.offset),works.length);
    if(selected!==state.selected || state.lastAnnounced<0){state.selected=selected;$('workIndex').textContent=`${String(selected+1).padStart(2,'0')} / ${works.length}`;$('workName').textContent=works[selected].title.toUpperCase();}
    if(Math.abs(state.target-state.offset)<.01 && selected!==state.lastAnnounced){$('announcement').textContent=`当前作品 ${selected+1}，${works[selected].title}`;state.lastAnnounced=selected;}
  }
  function tick() {
    state.frame=0;
    state.offset=state.reduced?state.target:state.offset+(state.target-state.offset)*.12;
    if(Math.abs(state.target-state.offset)<.0002)state.offset=state.target;
    let emphasizing=false;
    const active=state.hover>=0?state.hover:state.focused;
    state.emphasis=state.emphasis.map((value,index)=>{
      const target=index===active?1:0;
      const next=state.reduced?target:value+(target-value)*.17;
      if(Math.abs(target-next)<.0002)return target;
      emphasizing=true;return next;
    });
    const dimTarget=active>=0?1:0;
    state.dimming=state.reduced?dimTarget:state.dimming+(dimTarget-state.dimming)*.17;
    if(Math.abs(dimTarget-state.dimming)<.0002)state.dimming=dimTarget;else emphasizing=true;
    render();
    if(state.offset!==state.target || emphasizing)state.frame=requestAnimationFrame(tick);
  }
  function requestRender() {if(!state.frame)state.frame=requestAnimationFrame(tick);}
  function nearestTurn(index) {state.target+=wrap(index-state.target+works.length/2,works.length)-works.length/2;requestRender();}
  function step(delta) {state.hover=-1;state.target=Math.round(state.target)+delta;requestRender();}
  function reset() {
    if(viewer.open)closeViewer();
    state.offset=0;state.target=0;state.hover=-1;state.focused=-1;state.pointerX=0;state.pointerY=0;state.drag=null;state.suppressClickUntil=0;state.emphasis.fill(0);state.dimming=0;
    cursor.classList.remove('is-viewing','is-dragging');scene.classList.remove('is-dragging');render();
  }
  scene.addEventListener('pointerdown',event=>{
    if(event.button!==0 && event.pointerType!=='touch')return;
    state.drag={id:event.pointerId,startX:event.clientX,lastX:event.clientX,startTarget:state.target,lastTime:performance.now(),velocity:0,moved:false};
  });
  scene.addEventListener('pointermove',event=>{
    const rect=scene.getBoundingClientRect();
    cursor.style.left=`${event.clientX-rect.left}px`;cursor.style.top=`${event.clientY-rect.top}px`;
    if(event.pointerType!=='touch')scene.classList.add('is-pointing');
    state.pointerX=((event.clientX-rect.left)/bounds.width-.5)*12;state.pointerY=((event.clientY-rect.top)/bounds.height-.5)*7;
    const drag=state.drag;
    if(drag && drag.id===event.pointerId){
      const dx=event.clientX-drag.startX;
      if(Math.abs(dx)>6 && !drag.moved){drag.moved=true;scene.setPointerCapture?.(event.pointerId);state.hover=-1;cursor.classList.remove('is-viewing');cursor.classList.add('is-dragging');scene.classList.add('is-dragging');}
      if(drag.moved){
        const now=performance.now(),dt=Math.max(8,now-drag.lastTime);
        drag.velocity=(event.clientX-drag.lastX)/dt;
        state.target=drag.startTarget-dx/(bounds.cardWidth*.82);drag.lastX=event.clientX;drag.lastTime=now;
        event.preventDefault();
      }
    }
    requestRender();
  });
  function endDrag(event) {
    const drag=state.drag;if(!drag || (event && drag.id!==event.pointerId))return;
    if(drag.moved){state.suppressClickUntil=performance.now()+350;if(!state.reduced)state.target-=Math.max(-1.1,Math.min(1.1,drag.velocity))*Math.exp(-(performance.now()-drag.lastTime)/100)*.34;}
    if(event && scene.hasPointerCapture?.(event.pointerId))scene.releasePointerCapture(event.pointerId);
    state.drag=null;cursor.classList.remove('is-dragging');scene.classList.remove('is-dragging');requestRender();
  }
  scene.addEventListener('pointerup',endDrag);scene.addEventListener('pointercancel',endDrag);
  window.addEventListener('pointerup',endDrag);
  scene.addEventListener('lostpointercapture',()=>{if(state.drag)endDrag();});
  scene.addEventListener('pointerleave',()=>{scene.classList.remove('is-pointing');state.pointerX=0;state.pointerY=0;if(!state.drag){state.hover=-1;cursor.classList.remove('is-viewing');}requestRender();});
  scene.addEventListener('wheel',event=>{event.preventDefault();const delta=Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX:event.deltaY;state.hover=-1;state.target+=Math.max(-160,Math.min(160,delta*(event.deltaMode===1?16:1)))*.003;requestRender();},{passive:false});
  scene.addEventListener('keydown',event=>{
    // Native buttons retain Enter/Space semantics; the stage has its own shortcut.
    if(event.key==='ArrowRight' || event.key==='ArrowLeft'){
      event.preventDefault();const delta=event.key==='ArrowRight'?1:-1;
      if(event.target.classList.contains('poster-card'))cards[wrap(Number(event.target.dataset.index)+delta,works.length)].focus();else step(delta);
    }
    if(event.key==='Home'){event.preventDefault();reset();scene.focus();}
    if((event.key==='Enter' || event.key===' ') && event.target===scene){event.preventDefault();openViewer(wrap(Math.round(state.target),works.length),scene);}
  });
  function updateMotion() {
    document.documentElement.dataset.reducedMotion=String(state.reduced);
    $('motionToggle').setAttribute('aria-pressed',String(state.reduced));
    $('motionToggle').textContent=state.reduced?'动态已减少':'减少动态';
    if(state.reduced){state.offset=state.target;state.pointerX=0;state.pointerY=0;}requestRender();
  }
  $('motionToggle').addEventListener('click',()=>{state.manualMotion=true;state.reduced=!state.reduced;updateMotion();});
  motionMedia.addEventListener?.('change',event=>{if(!state.manualMotion){state.reduced=event.matches;updateMotion();}});
  $('previous').addEventListener('click',()=>step(-1));$('next').addEventListener('click',()=>step(1));
  $('reset').addEventListener('click',reset);$('homeLink').addEventListener('click',event=>{event.preventDefault();reset();});
  function showWork(index) {
    state.viewerIndex=wrap(index,works.length);const work=works[state.viewerIndex];
    $('viewerArt').innerHTML=posterMarkup(work);$('viewerTitle').textContent=work.title.toUpperCase();$('viewerDescription').textContent=work.description;$('viewerNumber').textContent=`${String(state.viewerIndex+1).padStart(2,'0')} / ${works.length}`;
    nearestTurn(state.viewerIndex);
  }
  function openViewer(index,trigger) {
    state.viewerReturn=trigger;state.hover=-1;cursor.classList.remove('is-viewing');scene.classList.remove('is-pointing');showWork(index);
    if(typeof viewer.showModal==='function')viewer.showModal();else viewer.setAttribute('open','');
    document.body.style.overflow='hidden';$('closeViewer').focus();
  }
  function closeViewer() {
    const returnTarget=state.viewerReturn?.classList.contains('poster-card')?cards[state.viewerIndex]:state.viewerReturn;
    if(typeof viewer.close==='function')viewer.close();else viewer.removeAttribute('open');
    document.body.style.overflow='';returnTarget?.focus();
  }
  $('closeViewer').addEventListener('click',closeViewer);
  $('viewerPrevious').addEventListener('click',()=>showWork(state.viewerIndex-1));$('viewerNext').addEventListener('click',()=>showWork(state.viewerIndex+1));
  viewer.addEventListener('click',event=>{if(event.target===viewer)closeViewer();});
  viewer.addEventListener('cancel',event=>{event.preventDefault();closeViewer();});
  viewer.addEventListener('keydown',event=>{
    if(event.key==='Escape'){event.preventDefault();closeViewer();}
    if(event.key==='ArrowRight' || event.key==='ArrowLeft'){event.preventDefault();showWork(state.viewerIndex+(event.key==='ArrowRight'?1:-1));}
    if(event.key==='Tab' && typeof viewer.showModal!=='function'){
      const focusable=[...viewer.querySelectorAll('button')],first=focusable[0],last=focusable.at(-1);
      if(event.shiftKey && document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey && document.activeElement===last){event.preventDefault();first.focus();}
    }
  });
  viewer.addEventListener('close',()=>{document.body.style.overflow='';});
  window.addEventListener('resize',measure);
  if(window.ResizeObserver)new ResizeObserver(measure).observe(scene);
  updateMotion();measure();render();
  // Read-only geometry inspection supports local deterministic checks.
  window.portfolioDepth={count:works.length,getPose:(index,offset)=>({...getPose(index,offset)}),getState:()=>({offset:state.offset,target:state.target,selected:state.selected,reduced:state.reduced,dragging:!!state.drag?.moved}),reset};
})();
