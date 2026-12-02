/* EasyV water-level behavior reference, implemented with animated native SVG paths. */
(() => {
  const SOURCE = 'https://easyv.cloud/help/docs/pv3xs1z070ad1z2x.html';
  let sequence = 0;
  window.EasyVChartCases.liquid = {
    title: 'EasyV · 水位波浪与预警',
    subtitle: '液面随数值平滑升降，波浪持续移动；超过 80% 时切换为预警色。',
    sourceUrl: SOURCE,
    mount(ctx) {
      const id = `easyv-liquid-${++sequence}`;
      const state = { value: 62, displayValue: 0, zone: '正常', displayZone: '正常', paused: false, phase: 0, replays: 0, frames: 0 };
      const cx = 360, cy = 164, radius = 118, bottom = cy + radius;
      ctx.stage.innerHTML = `<svg viewBox="180 0 440 340" width="100%" height="100%" style="display:block;overflow:visible" role="img" aria-label="水位图，液面低于80%为蓝青色，超过80%为红色"><defs><clipPath id="${id}-clip"><circle cx="${cx}" cy="${cy}" r="${radius - 5}"/></clipPath><linearGradient id="${id}-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#19d9cf"/><stop offset="1" stop-color="#326fff"/></linearGradient></defs><circle cx="${cx}" cy="${cy}" r="${radius}" fill="#061825" stroke="#24485f" stroke-width="1.5"/><g clip-path="url(#${id}-clip)"><path data-liquid-back fill="#19d9cf" fill-opacity=".23"/><path data-liquid-front fill="url(#${id}-fill)" fill-opacity=".76"/><path d="M${cx-radius} ${cy+radius-radius*1.6}H${cx+radius}" fill="none" stroke="#d3e8f3" stroke-opacity=".24" stroke-width="1" stroke-dasharray="4 5"/></g><text x="${cx}" y="${cy+8}" text-anchor="middle" fill="#e2edf4" font-size="36" font-weight="500" font-family="system-ui,sans-serif" data-liquid-value>0%</text><text x="${cx}" y="${cy+36}" text-anchor="middle" fill="#a8bfd0" font-size="12" font-family="system-ui,sans-serif">储水容量</text><path d="M${cx+radius+8} ${cy+radius-radius*1.6}H${cx+radius+27}" stroke="#52718a" stroke-width="1"/><text x="${cx+radius+35}" y="${cy+radius-radius*1.6+4}" fill="#7f98ad" font-size="11" font-family="system-ui,sans-serif">80% 预警线</text><text x="${cx}" y="321" text-anchor="middle" fill="#7f98ad" font-size="11" font-family="system-ui,sans-serif" data-liquid-zone>正常区间</text></svg>`;
      ctx.controls.innerHTML = '<label style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">水位 <input id="easyv-liquid-value" aria-label="水位百分比" type="range" min="0" max="100" step="1" value="62" style="width:min(240px,48vw)"><output id="easyv-liquid-output" for="easyv-liquid-value" style="min-width:40px;font-variant-numeric:tabular-nums">62%</output></label><button type="button" id="easyv-liquid-fill">补水 +15</button><button type="button" id="easyv-liquid-drain">排水 −15</button><button type="button" id="easyv-liquid-pause" aria-pressed="false">暂停波浪</button>';
      const front = ctx.stage.querySelector('[data-liquid-front]');
      const back = ctx.stage.querySelector('[data-liquid-back]');
      const valueText = ctx.stage.querySelector('[data-liquid-value]');
      const zoneText = ctx.stage.querySelector('[data-liquid-zone]');
      const range = ctx.controls.querySelector('#easyv-liquid-value');
      const output = ctx.controls.querySelector('#easyv-liquid-output');
      const pause = ctx.controls.querySelector('#easyv-liquid-pause');
      let from = 0, started = performance.now(), previousTime = started, frame = 0, disposed = false, lastReadout = '';
      const path = (value, phase, amplitude) => {
        const level = bottom - 2 * radius * value / 100;
        let d = `M${cx-radius-5},${bottom+5}`;
        for (let x = cx-radius-5; x <= cx+radius+5; x += 4) {
          const y = level + Math.sin((x-cx) / 27 + phase) * amplitude + Math.sin((x-cx) / 46 + phase * .58) * amplitude * .23;
          d += `L${x.toFixed(1)},${y.toFixed(2)}`;
        }
        return d + `L${cx+radius+5},${bottom+5}Z`;
      };
      function draw() {
        const warning = state.displayValue > 80;
        const percent = Math.round(state.displayValue);
        state.displayZone = warning ? '警戒' : '正常';
        front.setAttribute('d', path(state.displayValue, state.phase, 4.8));
        back.setAttribute('d', path(Math.min(100, state.displayValue + 1.8), -state.phase * .7 + 1.3, 5.5));
        front.setAttribute('fill', warning ? '#f16b7d' : `url(#${id}-fill)`);
        back.setAttribute('fill', warning ? '#f16b7d' : '#19d9cf');
        valueText.textContent = `${percent}%`;
        zoneText.textContent = warning ? '超出 80% 预警值' : '正常区间';
        zoneText.setAttribute('fill', warning ? '#f28a97' : '#7f98ad');
        const text = `当前水位 ${percent}% · ${warning ? '超出80%，预警' : '正常区间'}${state.paused ? ' · 波浪已暂停' : ''}`;
        if (text !== lastReadout) { lastReadout = text; ctx.setStatus(text); }
      }
      function update(next) {
        from = state.displayValue;
        state.value = Math.max(0, Math.min(100, Math.round(Number(next) || 0)));
        state.zone = state.value > 80 ? '警戒' : '正常';
        started = performance.now();
        range.value = String(state.value);
        output.textContent = `${state.value}%`;
        if (ctx.reducedMotion) state.displayValue = state.value;
        draw();
      }
      function tick(now) {
        if (disposed) return;
        const elapsed = Math.min(1, Math.max(0, (now - started) / 720));
        const eased = 1 - Math.pow(1 - elapsed, 3);
        state.displayValue = ctx.reducedMotion ? state.value : from + (state.value - from) * eased;
        if (!state.paused && !ctx.reducedMotion) state.phase += Math.min(40, now-previousTime) / 620;
        previousTime = now;
        state.frames += 1;
        draw();
        frame = requestAnimationFrame(tick);
      }
      function reset() {
        state.replays += 1;
        state.paused = false;
        state.phase = 0;
        state.displayValue = 0;
        pause.textContent = '暂停波浪';
        pause.setAttribute('aria-pressed', 'false');
        update(62);
      }
      range.addEventListener('input', () => update(range.value));
      ctx.controls.querySelector('#easyv-liquid-fill').addEventListener('click', () => update(state.value + 15));
      ctx.controls.querySelector('#easyv-liquid-drain').addEventListener('click', () => update(state.value - 15));
      pause.addEventListener('click', () => {
        state.paused = !state.paused;
        pause.textContent = state.paused ? '继续波浪' : '暂停波浪';
        pause.setAttribute('aria-pressed', String(state.paused));
        draw();
      });
      const svg = ctx.stage.querySelector('svg');
      svg.addEventListener('pointerenter', () => { svg.style.filter = 'brightness(1.08)'; });
      svg.addEventListener('pointerleave', () => { svg.style.filter = ''; });
      ctx.onDispose(() => { disposed = true; cancelAnimationFrame(frame); });
      reset();
      frame = requestAnimationFrame(tick);
      return { reset, state };
    }
  };
})();
