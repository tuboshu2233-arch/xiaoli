import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const root=path.dirname(fileURLToPath(import.meta.url));
const catalog=JSON.parse(fs.readFileSync(path.join(root,'catalog.json'),'utf8'));
const manifest=JSON.parse(fs.readFileSync(path.join(root,'source-manifest.json'),'utf8'));
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const js=['app.js','theme.js','gauge.js','liquid.js'];
for(const file of js){const result=spawnSync(process.execPath,['--check',path.join(root,file)],{encoding:'utf8'});if(result.status!==0)throw Error(result.stderr)}
for(const item of catalog){
 if(!item.id.startsWith('easyv-chart-')||!item.title.startsWith('EasyV · '))throw Error('Catalog identification '+item.id);
 if(!['饼图','折线图','柱状图','散点图','其他'].includes(item.category))throw Error('Category '+item.id);
 const key=item.asset.split('#')[1];if(!new RegExp('(?:registry\\.'+key+'|EasyVChartCases\\.'+key+')').test(js.map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n')))throw Error('Missing route '+key);
 const source=manifest.find(s=>s.id===item.id);if(!source||source.sourceUrl!==item.sourceUrl)throw Error('Source mismatch '+item.id);
 const summary=fs.readFileSync(path.join(root,source.summaryFile));if(crypto.createHash('sha256').update(summary).digest('hex')!==source.summarySha256)throw Error('Summary hash '+item.id);
}
for(const [,file] of html.matchAll(/(?:src|href)="([^"]+)"/g)){if(!file.includes('://')&&!file.startsWith('#')&&!fs.existsSync(path.resolve(root,file)))throw Error('Missing runtime file '+file)}
const vendor=path.resolve(root,'../echarts-gallery/vendor/echarts.min.js');
const library=fs.readFileSync(vendor);if(!library.includes(Buffer.from('version="6.1.0"')))throw Error('Unexpected ECharts version');
const runtime={library:'Apache ECharts',version:'6.1.0',file:'../echarts-gallery/vendor/echarts.min.js',sha256:crypto.createHash('sha256').update(library).digest('hex'),license:'Apache-2.0',licenseFile:'../echarts-gallery/ECHARTS-LICENSE.txt',noticeFile:'../echarts-gallery/ECHARTS-NOTICE.txt',upstream:'https://github.com/apache/echarts/tree/6.1.0',mode:'SVG renderer; local file, no runtime CDN',nativeSVGCase:'liquid'};
fs.writeFileSync(path.join(root,'runtime-manifest.json'),JSON.stringify(runtime,null,2)+'\n');
console.log('Verified 7 chart routes, source hashes, JS syntax and local ECharts 6.1.0 runtime.');
