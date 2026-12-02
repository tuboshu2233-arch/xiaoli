(() => {
  const mode = new URLSearchParams(location.search).get('position') === 'bottom' ? 'bottom' : 'top';
  const viewport = document.getElementById('viewport');
  const shell = document.getElementById('floating-shell');
  const origin = document.getElementById('nav-origin');
  const menu = document.getElementById('nav-menu');
  const toggle = document.getElementById('menu-toggle');
  const dialog = document.getElementById('hello-dialog');
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  document.body.classList.add('mode-' + mode);
  document.title = (mode === 'top' ? '吸顶悬浮' : '吸底悬浮') + ' · 拾动';
  document.getElementById('demo-title').textContent = mode === 'top' ? '吸顶悬浮 · Sticky Header' : '吸底悬浮 · Floating Dock';
  document.getElementById('hint').textContent = mode === 'top' ? '在预览内向下滚动，体验吸顶悬浮' : '在预览内向下滚动，底部导航始终保持可见';
  if (mode === 'bottom') document.getElementById('page').append(shell);
  // Fixed positioning uses the iframe viewport. Measure the content column to
  // account for both frame padding and the scrollport's native scrollbar.
  function alignDock() {
    if (mode !== 'bottom') return;
    const {left, width} = document.getElementById('about').getBoundingClientRect();
    if (width <= 0) return;
    if (Math.abs(parseFloat(shell.style.left) - left) > .1 || !shell.style.left) shell.style.left = left + 'px';
    if (Math.abs(parseFloat(shell.style.width) - width) > .1 || !shell.style.width) shell.style.width = width + 'px';
    if (shell.style.transform !== 'none') shell.style.transform = 'none';
  }
  alignDock();
  const layoutObserver = mode === 'bottom' && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(alignDock) : null;
  layoutObserver?.observe(viewport);
  layoutObserver?.observe(document.getElementById('about'));
  window.addEventListener('pagehide', () => layoutObserver?.disconnect(), {once: true});
  function setMenu(open, returnFocus = false) {
    menu.hidden = !open;
    shell.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.getElementById('menu-word').textContent = open ? 'Close' : 'Menu';
    if (returnFocus) toggle.focus();
  }
  function goTo(id) {
    const section = document.getElementById(id);
    const top = id === 'home' ? 0 : Math.max(0, section.offsetTop - (mode === 'top' ? 104 : 30));
    viewport.scrollTo({top, behavior: reducedMotion ? 'auto' : 'smooth'});
    setMenu(false);
  }
  function update() {
    const extent = viewport.scrollHeight - viewport.clientHeight;
    const ratio = extent > 0 ? Math.min(1, Math.max(0, viewport.scrollTop / extent)) : 0;
    const stuck = mode === 'bottom' || viewport.scrollTop > Math.max(0, origin.offsetTop - 16);
    shell.classList.toggle('is-stuck', stuck);
    document.getElementById('floating-label').textContent = mode === 'bottom' ? '已吸底 · 导航始终保持可见' : stuck ? '已吸顶 · 导航始终保持可见' : '向下滚动，导航将吸附顶部';
    document.getElementById('progress-fill').style.transform = `scaleX(${ratio})`;
    document.getElementById('read-progress').textContent = Math.round(ratio * 100) + '%';
    shell.dataset.position = mode;
    shell.dataset.floating = String(stuck);
  }
  let queued = false;
  viewport.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {queued = false; update();});
  }, {passive: true});
  window.addEventListener('resize', () => {alignDock(); update();});
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  document.querySelectorAll('[data-target]').forEach(button => button.addEventListener('click', () => goTo(button.dataset.target)));
  document.getElementById('reset').addEventListener('click', () => goTo('home'));
  document.addEventListener('pointerdown', event => {
    if (!shell.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) setMenu(false, true);
  });
  function showHello() {setMenu(false); dialog.showModal();}
  document.getElementById('get-started').addEventListener('click', showHello);
  document.getElementById('say-hello').addEventListener('click', showHello);
  dialog.addEventListener('click', event => {if (event.target === dialog) dialog.close();});
  update();
})();
