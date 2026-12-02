/* Presentation adapter only. Original examples and sample data stay in sources/. */
(() => {
  const colors = ['#3b70ff', '#23deda', '#856afa', '#e847bb', '#69befe', '#6e96f5', '#9edfe9', '#b4a8ff'];
  const ink = '#bdccd8', muted = '#8196a9', border = 'rgba(148,188,213,.18)';
  const axis = {
    axisLine: {lineStyle: {color: border}},
    axisTick: {lineStyle: {color: border}},
    axisLabel: {color: '#9ab0c2'},
    nameTextStyle: {color: muted},
    splitLine: {lineStyle: {color: 'rgba(108,139,157,.16)', type: 'dashed'}},
    splitArea: {areaStyle: {color: ['rgba(50,111,255,.025)', 'transparent']}}
  };
  const tooltip = {
    backgroundColor: 'rgba(41,59,78,.94)',
    borderColor: 'rgba(159,190,210,.18)', borderWidth: 1,
    textStyle: {color: '#bfd7e8', fontSize: 12}, padding: [12, 14],
    extraCssText: 'backdrop-filter:blur(8px);box-shadow:0 12px 32px #09121e25;border-radius:3px;'
  };
  const theme = {
    darkMode: true, color: colors, backgroundColor: 'transparent',
    textStyle: {color: ink, fontFamily: 'Inter,-apple-system,BlinkMacSystemFont,PingFang SC,Microsoft YaHei,sans-serif'},
    title: {textStyle: {color: '#cfdae4', fontSize: 14, fontWeight: 500}, subtextStyle: {color: muted, fontSize: 10}},
    legend: {textStyle: {color: '#afc1d0'}, inactiveColor: '#3d5367'},
    tooltip,
    categoryAxis: axis, valueAxis: axis, timeAxis: axis, logAxis: axis,
    radar: {
      axisName: {color: '#9ab0c2'}, axisLine: {lineStyle: {color: border}},
      splitLine: {lineStyle: {color: border}},
      splitArea: {areaStyle: {color: ['rgba(50,111,255,.04)', 'rgba(25,217,207,.02)']}}
    }
  };
  const each = (value, fn) => Array.isArray(value) ? value.map(fn) : fn(value);
  function styleAxis(value) {
    return {...value,
      axisLabel: {...value.axisLabel, color: '#9ab0c2'},
      nameTextStyle: {...value.nameTextStyle, color: muted},
      axisLine: {...value.axisLine, lineStyle: {...value.axisLine?.lineStyle, color: border}},
      axisTick: {...value.axisTick, lineStyle: {...value.axisTick?.lineStyle, color: border}},
      splitLine: {...value.splitLine, lineStyle: {...value.splitLine?.lineStyle, color: 'rgba(108,139,157,.16)', type: 'dashed'}}
    };
  }
  function gradient(echarts, color, faded) {
    return new echarts.graphic.LinearGradient(0, 0, 0, 1, [{offset: 0, color}, {offset: 1, color: faded}]);
  }
  function adapt(option) {
    const styled = {...option, backgroundColor: 'transparent', color: colors,
      textStyle: {...option.textStyle, color: ink}};
    if (option.title) styled.title = each(option.title, value => ({...value,
      textStyle: {...value.textStyle, color: '#cfdae4', fontSize: 14, fontWeight: 500},
      subtextStyle: {...value.subtextStyle, color: muted, fontSize: 10}
    }));
    if (option.legend) styled.legend = each(option.legend, value => ({...value,
      textStyle: {...value.textStyle, color: '#afc1d0'}, inactiveColor: '#3d5367'
    }));
    if (option.tooltip) styled.tooltip = each(option.tooltip, value => ({...value, ...tooltip}));
    for (const key of ['xAxis', 'yAxis']) if (option[key]) styled[key] = each(option[key], styleAxis);
    if (option.visualMap) styled.visualMap = each(option.visualMap, value => ({...value,
      inRange: {...value.inRange, color: ['#234bba', '#3b70ff', '#23deda']},
      textStyle: {...value.textStyle, color: ink}
    }));
    if (option.series) styled.series = each(option.series, (value, index = 0) => {
      const series = {...value, label: {...value.label, color: ink},
        endLabel: {...value.endLabel, color: colors[index % colors.length]}};
      if (value.type === 'bar') {
        series.itemStyle = {...value.itemStyle, color: gradient(window.echarts, '#3b70ff', '#234bba')};
        series.backgroundStyle = {...value.backgroundStyle, color: 'rgba(94,144,183,.08)'};
        if (value.emphasis) series.emphasis = {...value.emphasis,
          itemStyle: {...value.emphasis.itemStyle, color: gradient(window.echarts, '#69befe', '#326fff')}};
      }
      if (value.type === 'scatter' && value.itemStyle?.color) {
        const stops = index ? ['#55eeed', '#1598a9'] : ['#6595ff', '#2851d4'];
        series.itemStyle = {...value.itemStyle,
          color: new window.echarts.graphic.RadialGradient(.4, .3, 1, [{offset: 0, color: stops[0]}, {offset: 1, color: stops[1]}]),
          shadowColor: index ? 'rgba(25,217,207,.25)' : 'rgba(50,111,255,.25)'};
      }
      return series;
    });
    return styled;
  }
  window.echarts.registerTheme('gallery-original', theme);
  window.GalleryChartTheme = {name: 'gallery-original', adapt};
})();
