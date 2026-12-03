(() => {
  'use strict';
  const stage = document.getElementById('stage');
  const pack = document.getElementById('cardPack');
  const cards = [...pack.querySelectorAll('.work-card')];
  const cover = cards[0];
  const categories = cards.slice(1);
  const sheets = document.getElementById('coverSheets');
  const status = document.getElementById('status');
  const label = document.getElementById('selectionLabel');
  const toggle = document.getElementById('togglePack');
  const dialog = document.getElementById('workDialog');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const visualOrder = [4, 3, 2, 1];
  const works = [null,
    { title: '其他设计', eyebrow: '04 / BEYOND THE ORDINARY', description: '从三维物体到动态视觉，探索日常项目之外的新表达。让轻盈的形体、鲜明的色彩与一点想象，打开更多创意方向。', tags: ['EXPERIMENTAL', '3D VISUAL', 'MOTION'] },
    { title: '电商设计', eyebrow: '03 / OBJECTS WITH A STORY', description: '以光影、材质和细节建立产品的第一印象。这组香氛视觉用琥珀色调呈现气味的温度，把产品叙事带入购物体验。', tags: ['ART DIRECTION', 'CAMPAIGN', 'COMMERCE'] },
    { title: '平面设计', eyebrow: '02 / TYPE, COLOUR, COMPOSITION', description: '围绕字体、图像和留白展开视觉研究。以编辑式构图建立清晰的节奏，让品牌识别与情绪表达在同一张画面里相遇。', tags: ['GRAPHIC', 'IDENTITY', 'EDITORIAL'] },
    { title: 'UI 设计', eyebrow: '01 / DESIGNED FOR EVERYDAY', description: '温暖的空间，清晰的界面。以生活方式选购场景为起点，连接内容浏览、商品发现与轻松决策，探索更有亲和力的数字体验。', tags: ['INTERFACE', 'WEB DESIGN', 'EXPERIENCE'] }
  ];
  let progress = 0, target = 0, velocity = 0, frame = 0, lastFrame = 0;
  let hovered = -1, latched = false, replayTimer = 0, returnFocus = null, silenceFocus = false;
  const clamp = value => Math.min(1, Math.max(0, value));
  const lerp = (from, to, amount) => from + (to - from) * amount;

  function render() {
    const width = stage.clientWidth || window.innerWidth || 1100;
    const height = stage.clientHeight || 616;
    const compact = width <= 750;
    const dimensions = categories.map(card => ({
      width: card.offsetWidth || (compact ? 176 : width >= 1400 ? 237 : 222),
      height: card.offsetHeight || (compact ? 252 : width >= 1400 ? 319 : 302)
    }));
    const layoutScale = Math.min(1, height / (compact ? 552 : 616));
    const radius = compact ? Math.max(92, Math.min(238, width * .30)) : Math.min(400, width * .23);
    const backY = height * (compact ? .40 : .365);
    const coverY = backY + height * (compact ? .38 : .415);
    const groupTop = Math.max(0, backY - (compact ? 125 : 175) * layoutScale);
    const groupWidth = Math.min(width, radius * 2 + (compact ? 190 : 270) * layoutScale);
    pack.style.width = `${groupWidth}px`;
    pack.style.height = `${coverY + (compact ? 110 : 132) * layoutScale - groupTop}px`;
    pack.style.left = `${(width - groupWidth) / 2}px`;
    pack.style.top = `${groupTop}px`;
    pack.dataset.progress = clamp(progress).toFixed(4);
    pack.dataset.layoutScale = layoutScale.toFixed(4);
    cover.style.transform = `translate(-50%, -50%) translate3d(0px, ${(coverY - groupTop).toFixed(3)}px, 34px) rotateX(${(-3 * clamp(progress)).toFixed(3)}deg) scale(${(1.02 * layoutScale).toFixed(4)})`;
    cover.style.zIndex = '120';
    sheets.style.transform = `translate(-50%, -50%) translateY(${(coverY - groupTop - 9 * layoutScale).toFixed(3)}px) scale(${layoutScale.toFixed(4)})`;
    categories.forEach((card, offset) => {
      const index = offset + 1;
      const theta = Number(card.dataset.angle) * Math.PI / 180;
      const sin = Math.sin(theta);
      const depth = (Math.cos(theta) + 1) / 2;
      const stagger = visualOrder.indexOf(index) * .035;
      const amount = clamp((progress - stagger) / (1 - stagger));
      const hover = hovered === index && target === 1 ? 1 : 0;
      const openY = backY + Math.pow(depth, 3.6) * (coverY - backY);
      let x = lerp((offset - 1.5) * 3, sin * radius, amount);
      let y = lerp(coverY - (8 + offset * 2) * layoutScale, openY, amount) - hover * 24 * layoutScale;
      const openScale = (compact ? .76 : .86) + depth * (compact ? .23 : .16);
      let scale = (lerp(compact ? .57 : .64, openScale, amount) + hover * .06) * layoutScale;
      const z = depth * 25 * amount + hover * 96;
      const perspective = 1350 / (1350 - z);
      if (hover) {
        const cardSize = dimensions[offset];
        const headroom = compact ? 20 : 24;
        const topSpace = Math.min(80, height * .2);
        scale = Math.min(scale, (width - 24) / (cardSize.width * perspective), (height - topSpace - 16) / ((cardSize.height + headroom) * perspective));
        const halfWidth = cardSize.width * scale / 2;
        const halfHeight = cardSize.height * scale / 2;
        // Keep the complete, front-facing paper inside the preview after perspective.
        const limitX = Math.max(0, (width / 2 - 12) / perspective - halfWidth);
        x = Math.max(-limitX, Math.min(limitX, x));
        const minY = height / 2 + (topSpace - height / 2) / perspective + halfHeight + headroom * scale;
        const maxY = height / 2 + (height / 2 - 12) / perspective - halfHeight;
        y = Math.max(minY, Math.min(maxY, y));
      }
      // Project each complete card independently; shared 3D planes must never intersect.
      const screenX = x * perspective;
      const screenY = height / 2 + (y - height / 2) * perspective;
      card.style.transform = `translate(-50%, -50%) translate(${screenX.toFixed(3)}px, ${(screenY - groupTop).toFixed(3)}px) perspective(1350px) rotateY(${(-sin * 19 * amount * (1 - hover)).toFixed(3)}deg) rotateZ(${(sin * 6.8 * amount * (1 - hover)).toFixed(3)}deg) scale(${(scale * perspective).toFixed(4)})`;
      card.style.opacity = String(clamp(amount * 2));
      card.style.pointerEvents = target === 1 && amount > .55 ? 'auto' : 'none';
      card.style.zIndex = hover ? '300' : String(Math.round(depth * 70) + 10);
      card.classList.toggle('is-focused', Boolean(hover));
      card.dataset.depth = depth.toFixed(4);
      card.dataset.orbitX = x.toFixed(3);
      card.dataset.orbitY = y.toFixed(3);
    });
  }

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0; velocity = 0; lastFrame = 0;
  }
  function tick(time) {
    const step = lastFrame ? Math.min((time - lastFrame) / 16.667, 2) : 1;
    lastFrame = time;
    velocity += (target - progress) * .09 * step;
    velocity *= Math.pow(.72, step);
    progress += velocity * step;
    if (Math.abs(target - progress) < .0007 && Math.abs(velocity) < .0007) {
      progress = target; render(); stop(); return;
    }
    render(); frame = requestAnimationFrame(tick);
  }
  function setOpen(open) {
    target = open ? 1 : 0;
    if (!open) hovered = -1;
    pack.classList.toggle('is-open', open);
    cover.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-expanded', String(open));
    toggle.replaceChildren(document.createTextNode(open ? '收起作品 ' : '展开作品 '));
    const arrow = document.createElement('span');
    arrow.textContent = open ? '↙' : '↗'; arrow.setAttribute('aria-hidden', 'true'); toggle.append(arrow);
    categories.forEach(card => { card.disabled = !open; card.tabIndex = open ? 0 : -1; card.setAttribute('aria-hidden', String(!open)); });
    label.textContent = open ? '四个方向 / 选择分类预览' : '2026 / 点击封面展开';
    status.textContent = open ? '分类卡已展开 · 点击预览作品 · Escape 收起' : '悬停或点击封面展开 · 点击分类查看作品';
    if (reduced.matches) { stop(); progress = target; render(); }
    else if (!frame) { lastFrame = 0; frame = requestAnimationFrame(tick); }
  }
  function cancelReplay() { if (replayTimer) clearTimeout(replayTimer); replayTimer = 0; }
  function collapse(focusCover = false) {
    cancelReplay(); latched = false; hovered = -1; setOpen(false);
    if (focusCover) { silenceFocus = true; cover.focus(); silenceFocus = false; }
  }
  function fitDetailCard() {
    if (!dialog.open) return;
    const art = document.getElementById('dialogArt');
    const frame = art.querySelector('.detail-card-frame');
    const card = frame?.querySelector('.detail-card');
    if (!card) return;
    const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
    const viewportHeight = document.documentElement.clientHeight || window.innerHeight;
    const mobile = viewportWidth <= 560;
    const cardStyle = getComputedStyle(card);
    const width = card.offsetWidth || parseFloat(cardStyle.width) || (viewportWidth <= 750 ? 176 : viewportWidth >= 1400 ? 237 : 222);
    const height = card.offsetHeight || parseFloat(cardStyle.height) || (viewportWidth <= 750 ? 252 : viewportWidth >= 1400 ? 319 : 302);
    const indexTop = parseFloat(getComputedStyle(card.querySelector('.card-index')).top) || (viewportWidth <= 750 ? -18 : -22);
    const headroom = Math.max(0, -indexTop) + 2;
    const artStyle = getComputedStyle(art);
    const horizontalPadding = (parseFloat(artStyle.paddingLeft) || (mobile ? 20 : 24)) + (parseFloat(artStyle.paddingRight) || (mobile ? 20 : 24));
    const verticalPadding = (parseFloat(artStyle.paddingTop) || (mobile ? 44 : 36)) + (parseFloat(artStyle.paddingBottom) || 24);
    const dialogWidth = mobile ? viewportWidth - 28 : Math.min(760, viewportWidth - 32);
    const dialogHeight = mobile ? viewportHeight - 28 : Math.min(520, viewportHeight - 32);
    const availableWidth = Math.max(1, (art.clientWidth || (mobile ? dialogWidth : dialogWidth * .55)) - horizontalPadding);
    const availableHeight = Math.max(1, (art.clientHeight || dialogHeight) - verticalPadding);
    const scale = Math.min(1.75, availableWidth / width, availableHeight / (height + headroom));
    frame.style.setProperty('--detail-scale', scale.toFixed(5));
    frame.style.setProperty('--card-headroom', `${headroom}px`);
    frame.style.width = `${width * scale}px`;
    frame.style.height = `${(height + headroom) * scale}px`;
  }
  function openWork(index) {
    if (!target || dialog.open) return;
    cancelReplay();
    const work = works[index];
    document.getElementById('dialogTitle').textContent = work.title;
    document.getElementById('dialogEyebrow').textContent = work.eyebrow;
    document.getElementById('dialogDescription').textContent = work.description;
    document.getElementById('dialogTags').replaceChildren(...work.tags.map(text => {
      const tag = document.createElement('span'); tag.textContent = text; return tag;
    }));
    const fullCard = document.createElement('article');
    fullCard.className = 'work-card detail-card';
    fullCard.setAttribute('aria-label', `${work.title} · 完整卡片`);
    fullCard.append(...[...cards[index].childNodes].map(node => node.cloneNode(true)));
    const cardFrame = document.createElement('div');
    cardFrame.className = 'detail-card-frame';
    cardFrame.append(fullCard);
    document.getElementById('dialogArt').replaceChildren(cardFrame);
    returnFocus = cards[index];
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
    fitDetailCard();
    document.getElementById('closeDialog').focus();
  }
  function closeWork() {
    if (typeof dialog.close === 'function') dialog.close(); else dialog.removeAttribute('open');
    setOpen(true); returnFocus?.focus();
  }
  cover.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    cancelReplay(); setOpen(true);
  });
  cover.addEventListener('focus', () => { if (!silenceFocus) { cancelReplay(); setOpen(true); } });
  cover.addEventListener('click', () => { cancelReplay(); latched = !latched; setOpen(latched); });
  pack.addEventListener('pointerleave', event => { if (event.pointerType !== 'touch' && !dialog.open) collapse(); });
  pack.addEventListener('focusout', event => { if (!dialog.open && !pack.contains(event.relatedTarget)) collapse(); });
  categories.forEach((card, offset) => {
    const index = offset + 1;
    card.addEventListener('pointerenter', () => { hovered = index; render(); });
    // Keep the lifted card stable until another card is entered or the whole pack is left.
    // Otherwise moving its lower edge away from the pointer repeatedly toggles the pose.
    card.addEventListener('focus', () => { hovered = index; if (!silenceFocus) setOpen(true); render(); });
    card.addEventListener('blur', () => { hovered = -1; render(); });
    card.addEventListener('click', () => openWork(index));
    card.addEventListener('dragstart', event => event.preventDefault());
  });
  pack.addEventListener('keydown', event => {
    if (dialog.open) return;
    if (event.key === 'Escape') { event.preventDefault(); collapse(true); return; }
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home'].includes(event.key)) return;
    event.preventDefault(); cancelReplay();
    if (event.key === 'Home') { collapse(true); return; }
    setOpen(true);
    const index = Number(document.activeElement.dataset.index || 0);
    const current = visualOrder.indexOf(index);
    const direction = event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1;
    const next = current < 0 ? (direction > 0 ? 0 : 3) : (current + direction + 4) % 4;
    cards[visualOrder[next]].focus();
  });
  toggle.addEventListener('click', () => { cancelReplay(); latched = !target; setOpen(latched); });
  document.getElementById('replay').addEventListener('click', () => {
    cancelReplay(); stop(); progress = 0; target = 0; hovered = -1; latched = false; render(); setOpen(true);
    if (!reduced.matches) replayTimer = setTimeout(() => { replayTimer = 0; collapse(); }, 1650);
    status.textContent = reduced.matches ? '已展开分类卡 · 当前已减少动态效果' : '正在重播：封面展开，随后收回';
  });
  document.getElementById('reset').addEventListener('click', () => {
    cancelReplay(); if (dialog.open) closeWork(); stop(); progress = 0; target = 0; latched = false; hovered = -1;
    setOpen(false); stop(); render(); status.textContent = '已重置 · 悬停或点击封面重新展开';
  });
  document.getElementById('closeDialog').addEventListener('click', closeWork);
  document.getElementById('returnToOrbit').addEventListener('click', closeWork);
  dialog.addEventListener('click', event => { if (event.target === dialog) closeWork(); });
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeWork(); });
  window.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (dialog.open) closeWork(); else collapse(pack.contains(document.activeElement));
  });
  window.addEventListener('resize', () => { render(); fitDetailCard(); });
  if (typeof reduced.addEventListener === 'function') reduced.addEventListener('change', () => {
    cancelReplay(); stop(); progress = target; render();
  });
  if ('ResizeObserver' in window) {
    new ResizeObserver(render).observe(stage);
    new ResizeObserver(fitDetailCard).observe(document.getElementById('dialogArt'));
  }
  render();
})();
