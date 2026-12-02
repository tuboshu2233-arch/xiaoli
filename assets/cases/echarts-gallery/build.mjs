import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { transform } from '../../../components/react-bits/node_modules/esbuild/lib/main.js';
const root=dirname(fileURLToPath(import.meta.url));
const version='20261202-preview-1';
const cases=[
 {key:'line-race',title:'国家收入 · 折线竞速',category:'折线图',caption:'十秒线条生长 · 末端标签避让 · 悬停逐年对照',note:'Apache ECharts 官方 Line Race 原始示例。保留官方八个国家的历史样本数据、10 秒入场时间与末端标签布局；悬停按年份比较收入。这里展示的是官方示例动画，不是实时经济数据。',data:'life-expectancy-table'},
 {key:'line-gradient',title:'双向渐变 · 折线对照',category:'折线图',caption:'横轴 / 纵轴渐变映射 · 上下对照阅读',note:'Apache ECharts 官方 Line Gradient 原始示例。同一组官方样本在上下两个坐标系展示，分别按数值和时间位置映射渐变；悬停查看对应数据。保留原示例的 visualMap 与双坐标系配置。'},
 {key:'bar-race',title:'动态排序 · 横向柱状图',category:'柱状图',caption:'每 3 秒排序更新 · 数值动画 · 前三名追踪',note:'Apache ECharts 官方 Bar Race 原始示例。保留原作者的随机演示数据生成逻辑、3 秒更新间隔、实时排序和数值滚动；只展示当前前三名，适合观察名次追赶与交换位置。数据为演示随机值。'},
 {key:'bar-gradient',title:'点击柱子 · 区域缩放',category:'柱状图',caption:'渐变柱体 · 背景轨道 · 点击与触屏缩放',note:'Apache ECharts 官方渐变柱状图示例。保留蓝色渐变、背景柱轨道和 inside dataZoom；点击柱子缩放到附近区间，可用滚轮或触屏手势查看细节。标题、中文轴标签与数据均来自官方原例。'},
 {key:'bubble-gradient',title:'国家对照 · 渐变气泡图',category:'散点图',caption:'1990 / 2015 对照 · 气泡大小编码 · 悬停聚焦',note:'Apache ECharts 官方 Bubble Chart 原始示例。官方国家样本的收入、预期寿命和人口分别映射横轴、纵轴及气泡大小；悬停显示国家名称并聚焦系列，图例切换两组年份。保留原始径向渐变与阴影。'},
 {key:'scatter-effect',title:'重点标记 · 涟漪散点',category:'散点图',caption:'持续涟漪标记 · 普通散点背景 · 入场动效',note:'Apache ECharts 官方 Effect Scatter Chart 原始示例。两处重点样本持续向外发出涟漪，其余样本保持普通散点；可直接比较连续强调与静态数据背景的层次。样本数据和涟漪配置均保留官方原文。'},
 {key:'radar',title:'预算与支出 · 雷达对照',category:'其他',caption:'多维雷达入场 · 图例显隐 · 轮廓对照',note:'Apache ECharts 官方 Basic Radar Chart 原始示例。六个维度比较预算与实际支出，点击图例显隐对应系列；保留原作者的预算样本、指标上限和默认入场动画。'},
 {key:'sankey-energy',title:'能源流向 · 渐变桑基图',category:'其他',caption:'节点拖动 · 邻接高亮 · 渐变流向',note:'Apache ECharts 官方 Gradient Edge 桑基图原始示例。使用官方 energy.json 节点与连线数据；悬停高亮相邻能源路径并显示流量，拖动节点调整布局。渐变连线与曲率均沿用原始配置。',data:'energy'}
];
const sha=data=>createHash('sha256').update(data).digest('hex');
const records=[];
for(const item of cases){
 const canonical=await readFile(resolve(root,'sources',item.key+'.ts'),'utf8');
 const data=item.data?await readFile(resolve(root,'data',item.data+'.json'),'utf8'):'null';
 const prefix=`const echarts=window.echarts;const myChart=echarts.init(document.getElementById('chart'),window.GalleryChartTheme.name);let option;const ROOT_PATH='';const __offlineData=${data};const $={get(_url,callback){callback(__offlineData);}};let __configured=false;const __nativeSetOption=myChart.setOption.bind(myChart);myChart.setOption=function(config,...args){__configured=true;return __nativeSetOption(window.GalleryChartTheme.adapt(config),...args);};\n`;
 const suffix=`\nif(option&&!__configured)myChart.setOption(option);const __observer=new ResizeObserver(()=>myChart.resize());__observer.observe(document.getElementById('chart'));document.getElementById('replay').onclick=()=>location.reload();window.addEventListener('pagehide',()=>{__observer.disconnect();myChart.dispose();});`;
 const result=await transform(prefix+canonical+suffix,{loader:'ts',format:'iife',target:['safari16','chrome110'],minify:true,legalComments:'inline'});
 await mkdir(resolve(root,item.key),{recursive:true});
 await writeFile(resolve(root,item.key,'demo.js'),result.code);
 const url=`https://echarts.apache.org/examples/zh/editor.html?c=${item.key}`;
 await writeFile(resolve(root,item.key,'index.html'),`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${item.title} · Apache ECharts</title><link rel="stylesheet" href="../gallery.css?v=${version}"><script src="../vendor/echarts.min.js" defer></script><script src="../chart-theme.js?v=${version}" defer></script><script src="demo.js?v=${version}" defer></script></head><body><main><header><div><span class="eyebrow">APACHE ECHARTS / 官方案例</span><h1>${item.title}</h1></div><button id="replay" type="button">重新播放</button></header><div id="chart" role="img" aria-label="${item.title}官方示例"></div><footer><span>官方示例数据 · 本地运行</span><a href="${url}" target="_blank" rel="noreferrer">查看官方原例 ↗</a></footer></main></body></html>\n`);
 records.push({id:'echarts-'+item.key,title:item.title,category:item.category,kind:'embed',asset:`assets/cases/echarts-gallery/${item.key}/index.html?v=${version}`,url:`assets/cases/echarts-gallery/${item.key}/index.html?v=${version}`,previewLayout:'component',animated:true,source:'Apache ECharts 官方示例',collectionType:'官方开源案例',caption:item.caption,note:item.note+' 官方 TypeScript 源码与数据原文保存于本地，离线适配保留数据、时间轴和事件处理，展示层统一使用本站原有深蓝主题。',provenance:url,verifiedOn:'2026-12-02',sourceFile:`assets/cases/echarts-gallery/sources/${item.key}.ts`,sourceSha256:sha(canonical)});
}
await writeFile(resolve(root,'catalog.json'),JSON.stringify(records,null,2)+'\n');
console.log('Built',records.length,'official ECharts examples.');
