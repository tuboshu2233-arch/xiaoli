(function () {
  'use strict';
  const { paperCurve, fitBook, clamp } = window.BookGeometry;
  const book = document.getElementById('book');
  const size = document.getElementById('bookSize');
  const stage = document.querySelector('.stage');
  const leftPage = document.getElementById('leftPage');
  const rightPage = document.getElementById('rightPage');
  const root = document.getElementById('turnRoot');
  const shadowLeft = document.getElementById('shadowLeft');
  const shadowRight = document.getElementById('shadowRight');
  const previous = document.querySelector('.previous');
  const next = document.querySelector('.next');
  const navigation = document.getElementById('pageNavigation');
  const contentsToggle = document.getElementById('contentsToggle');
  const contentsPanel = document.getElementById('contentsPanel');
  const status = document.getElementById('pageStatus');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const chapters = ['The opening note', 'Type, with feeling', 'A study in color', 'Made of grids', 'The next chapter'];
  const SEGMENTS = 28;
  const state = { spread: 0, phase: 'idle', sheet: null, pageWidth: 400, pageHeight: 488, pointer: null, queuedTarget: null, destroyed: false };
  let pieces = [], animation = 0, replayTimer = 0, observer;
  const events = [];
  function on(target, name, handler, options) { target.addEventListener(name, handler, options); events.push(() => target.removeEventListener(name, handler, options)); }
  const folio = (index) => `<div class="folio-line"><span>DS / ${String(index + 1).padStart(2, '0')}</span><span>DESIGN STORIES</span></div>`;
  const foot = (index, name) => `<div class="page-foot"><span>${name}</span><span>${String(index + 1).padStart(2, '0')} / 10</span></div>`;
  const content = [
    `<div class="cover-orbit"></div><div class="cover-kicker">A FIELD GUIDE TO GOOD IDEAS</div><h2>Design<br>Notes.</h2><p class="cover-edition">VOLUME 01<br>OBSERVE. QUESTION. MAKE.</p>`,
    `<h2>目录 / Index</h2><p class="page-subtitle">A FEW THINGS WORTH TURNING OVER.</p><div class="index-grid">${chapters.map((name, i) => `<button class="chapter-button" type="button" data-spread="${i}"><b>${String(i + 1).padStart(2, '0')}</b><span>${name}</span><small>PAGE ${String(i * 2 + 1).padStart(2, '0')}</small></button>`).join('')}</div><div class="index-stamp">TURN<br>THE PAGE ↗</div>`,
    `<h2>A little<br>less.<br>A little<br>better.</h2><p class="body-copy">Make room for the idea.<br>Let the typography do the talking.</p>`,
    `<h2>Type, with feeling.</h2><p class="page-subtitle">THE SHAPE OF A VOICE</p><div class="type-big">Aa</div><p class="type-alphabet">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>0123456789 &amp;!?—</p><p class="body-copy">A clear thought. A generous margin.<br>Scale creates rhythm; space gives it a voice.</p><div class="spec-row"><span>DISPLAY / SANS SERIF</span><span>REGULAR · MEDIUM · BOLD</span></div><div class="spec-row"><span>LEADING / 0.90—1.70</span><span>DESIGNED TO BE READ</span></div>`,
    `<h2>Color<br>has a<br>feeling.</h2><p class="color-notes">A quiet green. A little warmth.<br>One unexpected note.</p><div class="color-disc"></div>`,
    `<h2>A study in color.</h2><p class="body-copy">A small palette with a wide vocabulary.<br>Balance comes from how colors share a page.</p><div class="palette-grid"><div class="swatch" style="background:#285e4e;color:#f0f0d8"><span class="swatch-name">FOREST</span><span>#285E4E · PRIMARY</span></div><div class="swatch" style="background:#e9e6da"><span class="swatch-name">PAPER</span><span>#E9E6DA · FOUNDATION</span></div><div class="swatch" style="background:#dce886"><span class="swatch-name">CITRON</span><span>#DCE886 · ACCENT</span></div><div class="swatch" style="background:#e28d68"><span class="swatch-name">TERRACOTTA</span><span>#E28D68 · WARMTH</span></div></div>`,
    `<div class="grid-lines">${'<span></span>'.repeat(6)}</div><h2>Order.<br>Space.<br>Surprise.</h2><p class="body-copy">A grid is a place to begin.<br>Build a rhythm, then find the moment<br>to step outside it.</p>`,
    `<h2>SMALL EXPERIMENTS / 01—02</h2><div class="posters"><div class="poster"><strong>FORM<br>&amp; FIELD</strong><i></i><small>AN EXERCISE IN BALANCE<br>TYPE / SHAPE / SPACE</small></div><div class="poster"><strong>MAKE<br>ROOM.</strong><i></i><small>A DIFFERENT POINT OF VIEW<br>COLLECTION 01</small></div></div><p class="poster-caption">Two compositions. The same simple ingredients.<br>A different arrangement changes the story.</p>`,
    `<h2>Every end<br>is a new<br>beginning.</h2><p class="body-copy">Keep a notebook.<br>Notice the small things.<br>Make something worth sharing.</p><div class="end-orbit"></div>`,
    `<h2>To be<br>continued.</h2><p class="body-copy">Good design begins with curiosity.<br>There is always another page.</p><button class="chapter-button" type="button" data-spread="0">BACK TO THE OPENING NOTE ↗</button>`
  ];
  const classes = ['cover-page', 'index-page', 'type-page', 'type-spec', 'color-intro', 'palette-page', 'grid-page', 'poster-page', 'end-page', 'back-page'];
  function page(index) { return `<article class="print ${classes[index]}" aria-label="第 ${index + 1} 页">${folio(index)}${content[index]}${foot(index, chapters[Math.floor(index / 2)].toUpperCase())}</article>`; }
  navigation.innerHTML = chapters.map((name, i) => `<button type="button" data-spread="${i}" aria-label="第 ${i + 1} 跨页：${name}">${String(i + 1).padStart(2, '0')}</button>`).join('');
  document.getElementById('chapterLinks').innerHTML = chapters.map((name, i) => `<button type="button" data-spread="${i}"><b>${String(i + 1).padStart(2, '0')}</b><span>${name}</span></button>`).join('');

  function updateControls() {
    const moving = state.phase !== 'idle';
    previous.disabled = state.spread === 0 || moving;
    next.disabled = state.spread === chapters.length - 1 || moving;
    document.querySelectorAll('.page-navigation [data-spread], .contents-panel [data-spread]').forEach((button) => {
      if (Number(button.dataset.spread) === state.spread) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    book.dataset.spread = String(state.spread);
    book.dataset.phase = state.phase;
    book.setAttribute('aria-busy', String(moving));
  }
  function showSpread() {
    leftPage.innerHTML = page(state.spread * 2);
    rightPage.innerHTML = page(state.spread * 2 + 1);
    updateControls();
    status.textContent = `第 ${state.spread + 1} / ${chapters.length} 跨页，${chapters[state.spread]}。左右方向键或拖动纸页翻阅。`;
  }
  function measure() {
    if (state.destroyed) return;
    const stageRect = stage.getBoundingClientRect();
    if (stageRect.width > 0 && stageRect.height > 0) {
      const styles = getComputedStyle(stage);
      const padding = (value) => parseFloat(value) || 0;
      const fitted = fitBook(stageRect.width, stageRect.height, {
        paddingX: padding(styles.paddingLeft) + padding(styles.paddingRight),
        paddingY: padding(styles.paddingTop) + padding(styles.paddingBottom),
        maxWidth: window.innerWidth >= 1600 ? 1140 : 990
      });
      size.style.width = `${fitted.width}px`;
      size.style.height = `${fitted.height}px`;
      state.pageWidth = fitted.width / 2;
      state.pageHeight = fitted.height;
    } else {
      const rect = size.getBoundingClientRect();
      state.pageWidth = rect.width > 0 ? rect.width / 2 : 400;
      state.pageHeight = rect.height > 0 ? rect.height : state.pageWidth * 2 / 1.64;
    }
    size.style.setProperty('--page-width', `${state.pageWidth}px`);
    size.style.setProperty('--page-height', `${state.pageHeight}px`);
    if (state.sheet) {
      positionPieces();
      renderTurn(state.sheet.progress);
    }
  }
  function positionPieces() {
    const width = state.pageWidth / SEGMENTS;
    pieces.forEach((piece, i) => {
      piece.el.style.width = `${width}px`;
      // The rear print is reversed across the leaf, not mirrored text.
      piece.front.style.width = `${width + 0.45}px`;
      piece.back.style.width = `${width + 0.45}px`;
      piece.front.firstElementChild.style.left = `${-i * width}px`;
      piece.back.firstElementChild.style.left = `${-(SEGMENTS - i - 1) * width}px`;
    });
  }
  function buildPaper(frontIndex, backIndex) {
    root.replaceChildren(); pieces = [];
    let parent = root;
    for (let i = 0; i < SEGMENTS; i += 1) {
      const el = document.createElement('div'); el.className = 'paper-segment';
      const front = document.createElement('div'); front.className = 'paper-face front'; front.innerHTML = page(frontIndex);
      const back = document.createElement('div'); back.className = 'paper-face back'; back.innerHTML = page(backIndex);
      el.append(front, back); parent.append(el); parent = el;
      pieces.push({ el, front, back });
    }
    root.inert = true;
    root.querySelectorAll('button').forEach((button) => { button.tabIndex = -1; });
    positionPieces(); root.hidden = false;
  }
  function beginTurn(direction) {
    if (state.destroyed || state.sheet || state.spread + direction < 0 || state.spread + direction >= chapters.length) return false;
    const target = state.spread + direction;
    state.sheet = { direction, target, progress: 0 };
    if (direction > 0) {
      leftPage.innerHTML = page(state.spread * 2);
      rightPage.innerHTML = page(target * 2 + 1);
      buildPaper(state.spread * 2 + 1, target * 2);
    } else {
      leftPage.innerHTML = page(target * 2);
      rightPage.innerHTML = page(state.spread * 2 + 1);
      buildPaper(target * 2 + 1, state.spread * 2);
    }
    book.dataset.direction = direction > 0 ? 'forward' : 'backward';
    renderTurn(0); return true;
  }
  function renderTurn(progress) {
    if (!state.sheet) return;
    const p = clamp(progress, 0, 1);
    state.sheet.progress = p;
    const physical = state.sheet.direction > 0 ? p : 1 - p;
    const curve = paperCurve(physical, state.pageWidth, SEGMENTS);
    curve.segments.forEach((segment, i) => {
      pieces[i].el.style.transform = `rotateY(${segment.delta}rad)`;
      const darkness = Math.abs(Math.sin(segment.angle)) * 0.8;
      pieces[i].front.style.setProperty('--shade', String(darkness));
      pieces[i].back.style.setProperty('--shade', String(darkness));
    });
    const lift = Math.sin(Math.PI * physical);
    shadowLeft.style.opacity = String(lift * physical * 0.42);
    shadowRight.style.opacity = String(lift * (1 - physical) * 0.45);
    shadowLeft.style.background = `linear-gradient(90deg,transparent ${Math.round(38 + 35 * (1 - physical))}%,#101818b3)`;
    shadowRight.style.background = `linear-gradient(90deg,#101818b3,transparent ${Math.round(35 + 55 * physical)}%)`;
    book.dataset.progress = p.toFixed(4);
    book.dataset.paperProgress = physical.toFixed(4);
    book.dataset.bend = curve.bend.toFixed(4);
    book.dataset.tipX = curve.tip.x.toFixed(2);
  }
  function finishTurn(commit) {
    if (!state.sheet) return;
    if (commit) state.spread = state.sheet.target;
    state.sheet = null; state.phase = 'idle';
    root.hidden = true; root.replaceChildren(); pieces = [];
    shadowLeft.style.opacity = '0'; shadowRight.style.opacity = '0';
    book.dataset.progress = '0'; book.dataset.bend = '0';
    book.classList.remove('is-dragging');
    showSpread();
    if (state.queuedTarget !== null && state.queuedTarget !== state.spread) queueStep();
    else state.queuedTarget = null;
  }
  function settleTo(target) {
    if (!state.sheet) return;
    cancelAnimationFrame(animation);
    const from = state.sheet.progress;
    state.phase = 'animating'; updateControls();
    if (reducedMotion.matches || Math.abs(target - from) < 0.001) { renderTurn(target); finishTurn(target === 1); return; }
    const duration = (340 + Math.abs(target - from) * 470) * (state.queuedTarget !== null ? 0.72 : 1);
    const started = performance.now();
    const tick = (time) => {
      if (state.destroyed || !state.sheet) return;
      const t = clamp((time - started) / duration, 0, 1);
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      renderTurn(from + (target - from) * eased);
      if (t < 1) animation = requestAnimationFrame(tick);
      else { animation = 0; finishTurn(target === 1); }
    };
    animation = requestAnimationFrame(tick);
  }
  function queueStep() {
    if (state.sheet || state.queuedTarget === null) return;
    if (state.queuedTarget === state.spread) { state.queuedTarget = null; return; }
    if (beginTurn(Math.sign(state.queuedTarget - state.spread))) settleTo(1);
  }
  function goTo(value) {
    if (state.destroyed || state.phase === 'dragging') return;
    state.queuedTarget = clamp(Number(value) || 0, 0, chapters.length - 1);
    queueStep();
  }
  function turnBy(direction) {
    if (state.phase !== 'idle') return;
    state.queuedTarget = null;
    if (beginTurn(direction)) settleTo(1);
  }
  function closeContents() { contentsPanel.hidden = true; contentsToggle.setAttribute('aria-expanded', 'false'); }
  on(contentsToggle, 'click', () => { const opening = contentsPanel.hidden; contentsPanel.hidden = !opening; contentsToggle.setAttribute('aria-expanded', String(opening)); });
  on(document, 'click', (event) => {
    const jump = event.target.closest('[data-spread]');
    if (jump && jump.tagName === 'BUTTON') { goTo(jump.dataset.spread); closeContents(); }
    else if (!contentsPanel.contains(event.target) && !contentsToggle.contains(event.target)) closeContents();
  });
  on(previous, 'click', () => turnBy(-1)); on(next, 'click', () => turnBy(1));
  on(document.getElementById('replay'), 'click', () => {
    cancelAnimationFrame(animation); clearTimeout(replayTimer);
    state.queuedTarget = null; state.pointer = null;
    if (state.sheet) finishTurn(false);
    state.spread = 0; showSpread(); closeContents();
    if (reducedMotion.matches) return;
    replayTimer = setTimeout(() => { replayTimer = 0; turnBy(1); }, 220);
  });
  on(document, 'keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    if (event.key === 'ArrowRight') { event.preventDefault(); turnBy(1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); turnBy(-1); }
    if (event.key === 'Home') { event.preventDefault(); goTo(0); }
    if (event.key === 'End') { event.preventDefault(); goTo(chapters.length - 1); }
    if (event.key === 'Escape') { closeContents(); if (state.phase === 'dragging') cancelDrag(); }
  });
  on(book, 'pointerdown', (event) => {
    if (state.phase !== 'idle' || (event.button !== undefined && event.button !== 0) || event.isPrimary === false || event.target.closest('button,a')) return;
    const bounds = book.getBoundingClientRect();
    const direction = event.clientX >= bounds.left + bounds.width / 2 ? 1 : -1;
    if (!beginTurn(direction)) return;
    clearTimeout(replayTimer); replayTimer = 0; state.queuedTarget = null;
    state.phase = 'dragging';
    state.pointer = { id: event.pointerId, startX: event.clientX, lastX: event.clientX, lastTime: performance.now(), velocity: 0, distance: 0 };
    book.classList.add('is-dragging'); updateControls();
    book.focus({ preventScroll: true });
    if (book.setPointerCapture) { try { book.setPointerCapture(event.pointerId); } catch (_) { /* Capture can be unavailable in an embedded test host. */ } }
    event.preventDefault();
  });
  on(book, 'pointermove', (event) => {
    const pointer = state.pointer;
    if (!pointer || event.pointerId !== pointer.id || state.phase !== 'dragging') return;
    const now = performance.now();
    const signedDistance = (pointer.startX - event.clientX) * state.sheet.direction;
    const elapsed = Math.max(1, now - pointer.lastTime);
    pointer.velocity = (pointer.lastX - event.clientX) * state.sheet.direction / elapsed;
    pointer.lastX = event.clientX; pointer.lastTime = now; pointer.distance = Math.max(pointer.distance, Math.abs(signedDistance));
    renderTurn(signedDistance / (state.pageWidth * 1.6));
    event.preventDefault();
  });
  function releasePointer(event) {
    const pointer = state.pointer;
    if (!pointer || event.pointerId !== pointer.id || state.phase !== 'dragging') return;
    const progress = state.sheet.progress;
    const recentlyMoved = performance.now() - pointer.lastTime < 140;
    const commit = progress > 0.43 || (progress > 0.08 && recentlyMoved && pointer.velocity > 0.55);
    state.pointer = null;
    if (book.releasePointerCapture) { try { book.releasePointerCapture(event.pointerId); } catch (_) {} }
    book.classList.remove('is-dragging');
    // A short outer-page tap is also a discoverable way to turn a page.
    settleTo(pointer.distance < 5 ? 1 : commit ? 1 : 0);
  }
  function cancelDrag(event) { if (!state.pointer || (event?.pointerId !== undefined && event.pointerId !== state.pointer.id)) return; state.pointer = null; book.classList.remove('is-dragging'); settleTo(0); }
  on(book, 'pointerup', releasePointer);
  on(book, 'pointercancel', cancelDrag);
  on(book, 'lostpointercapture', () => { if (state.phase === 'dragging') cancelDrag(); });
  on(window, 'blur', cancelDrag);
  on(window, 'resize', measure);
  const motionChange = () => { if (reducedMotion.matches && state.phase === 'animating') { cancelAnimationFrame(animation); renderTurn(1); finishTurn(true); } };
  if (reducedMotion.addEventListener) on(reducedMotion, 'change', motionChange);
  function destroy() {
    if (state.destroyed) return;
    state.destroyed = true; cancelAnimationFrame(animation); clearTimeout(replayTimer);
    if (observer) observer.disconnect(); events.forEach((remove) => remove());
    root.replaceChildren(); root.hidden = true; pieces = []; state.pointer = null;
  }
  on(window, 'pagehide', (event) => { if (!event.persisted) destroy(); });
  window.portfolioBook = Object.freeze({
    getState: () => ({ spread: state.spread, phase: state.phase, progress: state.sheet?.progress || 0, direction: state.sheet?.direction || 0, pageWidth: state.pageWidth, pageHeight: state.pageHeight, segments: pieces.length, reducedMotion: reducedMotion.matches, destroyed: state.destroyed }),
    goTo, destroy
  });
  measure(); showSpread();
  if (typeof ResizeObserver !== 'undefined') { observer = new ResizeObserver(measure); observer.observe(stage); }
}());
