/* Local presentation theme. Charts reference EasyV public behavior docs, not product code. */
(()=>{
 const color=['#326fff','#19d9cf','#5c9cfa','#6ebdd7','#2954a6','#368d9f'];
 const axis={axisLine:{lineStyle:{color:'rgba(148,188,213,.2)'}},axisTick:{show:false},axisLabel:{color:'#7f98ad',fontSize:11},splitLine:{lineStyle:{color:'rgba(148,188,213,.09)',type:'dashed'}},nameTextStyle:{color:'#7f98ad',fontSize:11}};
 const theme={darkMode:true,backgroundColor:'transparent',color,textStyle:{color:'#e2edf4',fontFamily:'system-ui,-apple-system,PingFang SC,sans-serif'},legend:{textStyle:{color:'#a9becf',fontSize:11},inactiveColor:'#31485a',itemWidth:9,itemHeight:9},tooltip:{backgroundColor:'#0b2438',borderColor:'rgba(148,188,213,.22)',borderWidth:1,textStyle:{color:'#e2edf4',fontSize:12},padding:[9,12],extraCssText:'border-radius:6px;box-shadow:none;'},categoryAxis:axis,valueAxis:axis,title:{textStyle:{color:'#e2edf4',fontWeight:500,fontSize:16},subtextStyle:{color:'#7f98ad',fontSize:11}}};
 echarts.registerTheme('easyv-local',theme);window.EasyVChartTheme={name:'easyv-local',color};
})();
