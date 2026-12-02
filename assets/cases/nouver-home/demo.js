(function () {
  'use strict';

  var IMAGES = [
    'images/velvet-portrait.jpg',
    'images/amber-perfume.jpg',
    'images/lace-portrait.jpg',
    'images/satin-chain.jpg',
    'images/rain-lip.jpg',
    'images/night-coat.jpg'
  ];

  var WORDS = ['website', 'home', 'style'];
  var PROMPTS = [
    'Frameboard a 30-second fragrance film lit only by candlelight',
    'Generate a noir campaign for a winter velvet collection',
    'Storyboard a 15-second perfume ad shot in Paris after midnight',
    'Build a slow reveal title sequence for a couture house'
  ];

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var unit = 19.2;

  var track = document.getElementById('band-track');
  var tiles = [];
  var TILE_COUNT = 18;

  function buildTiles(count) {
    while (track.firstChild) track.removeChild(track.firstChild);
    tiles.length = 0;
    TILE_COUNT = count;
    for (var i = 0; i < count; i++) {
      var tile = document.createElement('div');
      tile.className = 'tile';
      tile.style.backgroundImage = 'url("' + IMAGES[i % IMAGES.length] + '")';
      track.appendChild(tile);
      tiles.push({ el: tile, phase: i / count });
    }
  }

  buildTiles(TILE_COUNT);

  function measure() {
    unit = Math.min(window.innerWidth, window.innerHeight * 1.35) / 100;
    var want = (window.innerHeight > 0 && window.innerWidth / window.innerHeight < 1) ? 10 : 18;
    if (want !== TILE_COUNT) buildTiles(want);
  }

  function layout(phase) {
    for (var i = 0; i < tiles.length; i++) {
      var t = tiles[i];
      var u = ((t.phase + phase) % 1 + 1) % 1;
      u = u * 2.16 - 1.08;
      var au = Math.abs(u);
      if (au > 1.02) {
        t.el.style.visibility = 'hidden';
        continue;
      }
      t.el.style.visibility = 'visible';
      var sign = u < 0 ? -1 : 1;
      var x = sign * 47 * (au + 1.45 * Math.pow(au, 3.4)) / 2.45;
      var portrait = window.innerHeight >= window.innerWidth * 1.05;
      var sx = 1 + (portrait ? 2.8 : 4.4) * Math.pow(au, 3);
      var sy = 1 + (portrait ? 5.2 : 9.4) * Math.pow(au, 3.1);
      var dy = 1 * au * au;
      t.el.style.transform = 'translate(-50%,-50%) translate(' + (x * unit) + 'px,' + (dy * unit) + 'px) scale(' + sx + ',' + sy + ')';
      t.el.style.zIndex = String(Math.round(au * 100));
    }
  }

  measure();
  layout(0);

  var phase = 0;
  var last = performance.now();
  function tick(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduceMotion) phase = (phase + dt * 0.055) % 1;
    layout(phase);
    requestAnimationFrame(tick);
  }
  if (!reduceMotion) requestAnimationFrame(tick);

  window.addEventListener('resize', function () {
    measure();
    layout(phase);
  });

  /* ---------- 标题关键词切换 ---------- */
  var wordEl = document.getElementById('word');
  var wordIndex = 0;
  var SCRAMBLE = 'abcdefghijklmnopqrstuvwxyz';

  function scrambleText(length) {
    var out = '';
    for (var i = 0; i < length; i++) out += SCRAMBLE.charAt(Math.floor(Math.random() * SCRAMBLE.length));
    return out;
  }

  function switchWord(next) {
    var target = next;
    var ticks = 0;
    wordEl.classList.add('is-glitching');
    var timer = setInterval(function () {
      ticks++;
      if (ticks < 8) {
        wordEl.textContent = scrambleText(target.length);
      } else {
        clearInterval(timer);
        wordEl.textContent = target;
        setTimeout(function () { wordEl.classList.remove('is-glitching'); }, 200);
      }
    }, 55);
  }

  if (!reduceMotion) {
    setInterval(function () {
      wordIndex = (wordIndex + 1) % WORDS.length;
      switchWord(WORDS[wordIndex]);
    }, 2400);
  }

  /* ---------- 提示框打字 ---------- */
  var promptText = document.getElementById('promptText');
  var promptInput = document.getElementById('promptInput');
  var promptForm = document.getElementById('prompt');
  var promptIndex = 0;
  var typeTimer = null;
  var paused = false;

  function typeNext() {
    if (paused) return;
    var text = PROMPTS[promptIndex];
    var pos = 0;
    promptText.textContent = '';
    typeTimer = setInterval(function () {
      if (paused) { clearInterval(typeTimer); typeTimer = null; return; }
      pos += 1;
      promptText.textContent = text.slice(0, pos);
      if (pos >= text.length) {
        clearInterval(typeTimer);
        typeTimer = null;
        setTimeout(function () {
          if (paused) return;
          promptIndex = (promptIndex + 1) % PROMPTS.length;
          promptText.textContent = '';
          setTimeout(typeNext, 420);
        }, 2800);
      }
    }, 42);
  }

  promptText.textContent = PROMPTS[0];
  setTimeout(typeNext, 1500);

  promptInput.addEventListener('focus', function () { paused = true; });
  promptInput.addEventListener('blur', function () {
    paused = false;
    if (!promptInput.value) { promptIndex = 0; setTimeout(typeNext, 600); }
  });
  promptInput.addEventListener('input', function () {
    paused = true;
    if (promptInput.value) promptText.textContent = promptInput.value;
  });
  promptForm.addEventListener('submit', function (e) { e.preventDefault(); });

  /* ---------- 底部品牌墙无缝滚动 ---------- */
  var marqueeTrack = document.getElementById('marqueeTrack');
  if (marqueeTrack) {
    var items = Array.prototype.slice.call(marqueeTrack.children);
    items.forEach(function (node) {
      var clone = node.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      marqueeTrack.appendChild(clone);
    });
  }
})();
