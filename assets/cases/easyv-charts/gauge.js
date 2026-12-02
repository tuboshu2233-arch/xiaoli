/* EasyV public gauge behavior reference; this is an independent ECharts implementation. */
(() => {
  const SOURCE = 'https://easyv.cloud/help/docs/eni063an61no8ln8.html';
  window.EasyVChartCases.gauge = {
    title: 'EasyV · 仪表指针动画',
    subtitle: '调整数值，观察指针与指标同步补间；圆环区间表达负载状态。',
    sourceUrl: SOURCE,
    mount(ctx) {
      const chart = ctx.newChart();
      const state = { value: 64, zone: '正常', replays: 0, hover: false };
      ctx.controls.innerHTML = '<label style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">负载 <input id="easyv-gauge-value" aria-label="仪表负载" type="range" min="0" max="100" step="1" value="64" style="width:min(240px,48vw)"><output id="easyv-gauge-output" for="easyv-gauge-value" style="min-width:40px;font-variant-numeric:tabular-nums">64%</output></label><button type="button" data-gauge-value="35">低负载</button><button type="button" data-gauge-value="64">常规</button><button type="button" data-gauge-value="92">高负载</button>';
      const range = ctx.controls.querySelector('#easyv-gauge-value');
      const output = ctx.controls.querySelector('#easyv-gauge-output');
      const presets = [...ctx.controls.querySelectorAll('[data-gauge-value]')];
      const status = () => ctx.setStatus(`实时负载 ${state.value}% · ${state.zone}${state.value > 80 ? '，已进入高负载区间' : ''}`);
      function option(value) {
        return {
          animation: !ctx.reducedMotion,
          animationDuration: 850,
          animationDurationUpdate: 700,
          animationEasing: 'cubicOut',
          animationEasingUpdate: 'cubicInOut',
          tooltip: { trigger: 'item', formatter: p => `${p.name}：${p.value}%` },
          series: [{
            id: 'load-gauge', type: 'gauge', min: 0, max: 100,
            startAngle: 180, endAngle: 0, splitNumber: 5,
            center: ['50%', '72%'], radius: '92%',
            axisLine: { lineStyle: { width: 13, color: [[0.5, '#326fff'], [0.8, '#19d9cf'], [1, '#f16b7d']] } },
            axisTick: { distance: 4, splitNumber: 4, length: 5, lineStyle: { width: 1, color: '#69859a' } },
            splitLine: { distance: 2, length: 10, lineStyle: { width: 1, color: '#a3becf' } },
            axisLabel: { distance: 23, color: '#7f98ad', fontSize: 11 },
            pointer: { show: true, length: '64%', width: 4, itemStyle: { color: value > 80 ? '#f16b7d' : '#19d9cf' } },
            anchor: { show: true, size: 10, showAbove: true, itemStyle: { color: '#e2edf4', borderColor: '#10354d', borderWidth: 3 } },
            title: { show: true, offsetCenter: [0, '42%'], color: '#7f98ad', fontSize: 12 },
            detail: { show: true, valueAnimation: true, offsetCenter: [0, '20%'], fontSize: 30, fontWeight: 500, color: '#e2edf4', formatter: '{value}%' },
            data: [{ value, name: '设备负载' }],
            emphasis: { itemStyle: { opacity: 1 } }
          }]
        };
      }
      function update(next, replay = false) {
        state.value = Math.max(0, Math.min(100, Math.round(Number(next) || 0)));
        state.zone = state.value > 80 ? '高负载' : state.value < 50 ? '低负载' : '正常';
        range.value = String(state.value);
        output.textContent = `${state.value}%`;
        for (const button of presets) button.setAttribute('aria-pressed', String(Number(button.dataset.gaugeValue) === state.value));
        if (replay) chart.clear();
        chart.setOption(option(state.value), { notMerge: replay });
        status();
      }
      function reset() {
        state.replays += 1;
        state.hover = false;
        update(64, true);
      }
      range.addEventListener('input', () => update(range.value));
      presets.forEach(button => button.addEventListener('click', () => update(button.dataset.gaugeValue)));
      chart.on('mouseover', event => {
        if (event.componentType !== 'series') return;
        state.hover = true;
        ctx.setStatus(`设备负载 ${state.value}% · 指针位置随数值变化`);
      });
      chart.on('globalout', () => { state.hover = false; status(); });
      reset();
      return { reset, state };
    }
  };
})();
