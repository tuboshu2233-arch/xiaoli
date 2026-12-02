/* Locally hosted LottieFiles sources; see source-manifest.json and licenses/. */
(()=>{
 const definitions={
  ring:{title:'弹性圆点 · 加载',hint:'圆点依次下落与回弹，提示持续处理中',status:'正在加载',loop:true},
  dots:{title:'环形圆点 · 加载',hint:'环形圆点交替缩放，用于局部等待',status:'正在同步',loop:true},
  success:{title:'描边勾选 · 成功',hint:'点击重播，观察圆环与勾选依次完成',status:'操作已完成',tone:'success'},
  error:{title:'叉号反馈 · 失败',hint:'点击重试，重新播放失败结果反馈',status:'操作未完成，请重试',tone:'error'},
  empty:{title:'查无结果 · 空状态',hint:'搜索结束后，以纸张与放大镜提示无结果',status:'没有找到匹配的内容'},
  badge:{title:'星形徽标 · 点亮',hint:'点击领取，星形徽标轻量显现',status:'已达成新的里程碑'},
  bell:{title:'提醒铃铛 · 悬停',hint:'悬停或聚焦播放，移开后反向恢复',status:'将鼠标移入铃铛',trigger:'hover'},
  toggle:{title:'弹性开关 · 点击切换',hint:'点击开关，在开启与关闭之间切换',status:'自动同步已关闭',trigger:'toggle'}
 };
 let player=null,key=null,on=false,hovering=false;
 const app=document.getElementById('app');
 function render(){
  player?.destroy();key=location.hash.slice(1);if(!definitions[key])key='ring';on=false;hovering=false;
  const def=definitions[key],src=window.LOTTIE_SOURCES.find(s=>s.id===key);
  app.innerHTML=`<section class="demo"><p class="eyebrow">LOTTIE MICRO FEEDBACK</p><h1>${def.title}</h1><p class="hint">${def.hint}</p><button class="stage" data-key="${key}" data-interactive="${!!def.trigger}" type="button" aria-label="${def.trigger==='toggle'?'切换自动同步':def.trigger==='hover'?'播放提醒铃铛':'重播动画'}" ${def.trigger==='toggle'?'role="switch" aria-checked="false"':''}><div class="animation" aria-hidden="true"></div></button><p class="result"><span class="state-chip" data-tone="${def.tone||''}">${def.status}</span></p><div class="controls"><button id="replay" type="button">${key==='error'?'重试':key==='badge'?'领取徽标':'重播'}</button><button id="pause" type="button" aria-pressed="false">暂停</button>${!def.trigger?`<label><input id="loop" type="checkbox" ${def.loop?'checked':''}>循环</label>`:''}</div><p class="credit">动画：<a href="${src.sourceUrl}" target="_blank" rel="noopener noreferrer">${src.author} / LottieFiles</a> · <a href="licenses/Lottie-Simple-License.txt" target="_blank">Lottie Simple License</a><br>原始矢量动画 · 本地播放 · 颜色适配</p></section>`;
  const stage=app.querySelector('.stage'),status=app.querySelector('.state-chip'),pause=app.querySelector('#pause');
  player=lottie.loadAnimation({container:app.querySelector('.animation'),renderer:'svg',loop:!!def.loop,autoplay:!def.trigger,animationData:JSON.parse(JSON.stringify(window.LOTTIE_ANIMATIONS[key])),rendererSettings:{progressiveLoad:false,hideOnTransparent:true}});
  player.addEventListener('DOMLoaded',()=>{stage.dataset.ready='true';if(def.trigger)player.goToAndStop(0,true);});
  player.addEventListener('complete',()=>{pause.textContent='播放';pause.setAttribute('aria-pressed','true');});
  const resumeLabel=()=>{pause.textContent='暂停';pause.setAttribute('aria-pressed','false');};
  const toggle=()=>{on=!on;stage.setAttribute('aria-checked',String(on));status.textContent=on?'自动同步已开启':'自动同步已关闭';player.setDirection(1);player.playSegments(on?[0,56]:[90,147],true);resumeLabel();};
  const replay=()=>{if(def.trigger==='toggle'){toggle();return}player.setDirection(1);player.goToAndPlay(0,true);resumeLabel();};
  stage.addEventListener('click',def.trigger==='toggle'?toggle:replay);
  if(def.trigger==='hover'){
   const enter=()=>{hovering=true;status.textContent='你有一条新的提醒';player.setDirection(1);player.play();resumeLabel();};
   const leave=()=>{hovering=false;status.textContent='将鼠标移入铃铛';player.setDirection(-1);player.play();resumeLabel();};
   stage.addEventListener('pointerenter',enter);stage.addEventListener('pointerleave',leave);stage.addEventListener('focus',enter);stage.addEventListener('blur',leave);
  }
  app.querySelector('#replay').onclick=replay;
  pause.onclick=()=>{if(player.isPaused){if(player.currentFrame>=player.totalFrames-1&&!def.trigger)player.goToAndPlay(0,true);else player.play();resumeLabel()}else{player.pause();pause.textContent='播放';pause.setAttribute('aria-pressed','true')}};
  app.querySelector('#loop')?.addEventListener('change',event=>{player.loop=event.target.checked;if(player.loop&&player.isPaused)replay()});
  if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){player.addEventListener('DOMLoaded',()=>{player.goToAndStop(def.trigger?0:Math.floor(player.totalFrames*.7),true);pause.textContent='播放';pause.setAttribute('aria-pressed','true')});}
  window.__lottieDemo={get player(){return player},get key(){return key},get on(){return on},get hovering(){return hovering}};
 }
 addEventListener('hashchange',render);render();
})();
