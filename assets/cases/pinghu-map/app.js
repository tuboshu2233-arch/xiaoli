'use strict';
const data=window.PINGHU_DATA;
const amberNames=['曹桥街道','当湖街道','独山港镇'];
const colorFor=n=>amberNames.includes(n)?'#dfb250':'#5aad86';
const fillFor=n=>amberNames.includes(n)?'#ffdf93':'#b9e8c7';
const $=id=>document.getElementById(id);
let selected=null, labelsVisible=true, fillsVisible=true, opacity=.60;
const map=L.map('map',{zoomControl:false,attributionControl:true,preferCanvas:false,minZoom:9,maxZoom:17,zoomSnap:.1,zoomDelta:.5});
map.attributionControl.setPrefix('<a href="https://leafletjs.com/" target="_blank" rel="noopener">Leaflet</a>');
const base=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',crossOrigin:true}).addTo(map);
let tileLoaded=false;
base.on('tileload',()=>{tileLoaded=true;$('map-status').textContent='街镇边界来自所提供的 GeoJSON';});
base.on('tileerror',()=>{if(!tileLoaded)$('map-status').textContent='底图暂未加载 · 街镇边界可正常查看';});
L.control.scale({position:'bottomright',imperial:false,maxWidth:90}).addTo(map);
const layers={},markers={},anchors={};
function inRing(p,ring){let inside=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;}
function inPoly(p,poly){return inRing(p,poly[0])&&!poly.slice(1).some(r=>inRing(p,r));}
function area(r){let a=0;for(let i=1;i<r.length;i++)a+=r[i-1][0]*r[i][1]-r[i][0]*r[i-1][1];return Math.abs(a/2);}
function distSegment(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1];const t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy);}
function interiorAnchor(f){const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;const poly=polys.reduce((a,b)=>area(a[0])>area(b[0])?a:b);const pts=poly[0];const minX=Math.min(...pts.map(p=>p[0])),maxX=Math.max(...pts.map(p=>p[0])),minY=Math.min(...pts.map(p=>p[1])),maxY=Math.max(...pts.map(p=>p[1]));let best=pts[0],score=-1;for(let x=0;x<34;x++)for(let y=0;y<34;y++){const p=[minX+(x+.5)/34*(maxX-minX),minY+(y+.5)/34*(maxY-minY)];if(!inPoly(p,poly))continue;let d=Infinity;for(const r of poly)for(let i=1;i<r.length;i++)d=Math.min(d,distSegment(p,r[i-1],r[i]));if(d>score){score=d;best=p;}}return best;}
function style(f){const n=f.properties.name;return{color:colorFor(n),fillColor:fillFor(n),weight:selected===n?3:1.8,opacity:.92,fillOpacity:fillsVisible?(selected===n?Math.min(opacity+.17,1):opacity):0,lineJoin:'round'};}
const regions=L.geoJSON(data,{style,onEachFeature:(f,layer)=>{const n=f.properties.name;layers[n]=layer;layer.on({mouseover:()=>{layer.setStyle({weight:3,fillOpacity:fillsVisible?Math.min(opacity+.14,1):0});layer.bringToFront();},mouseout:()=>layer.setStyle(style(f)),click:e=>{L.DomEvent.stopPropagation(e);selectTown(n);}});}}).addTo(map);
const labelLayer=L.layerGroup().addTo(map);
for(const f of data.features){const n=f.properties.name;const p=interiorAnchor(f);anchors[n]=p;markers[n]=L.marker([p[1],p[0]],{interactive:false,icon:L.divIcon({className:'town-marker',html:`<div class="marker-content ${amberNames.includes(n)?'amber-marker':''}"><div class="pin"></div><div class="town-label">${n}</div></div>`,iconSize:[0,0],iconAnchor:[0,0]})}).addTo(labelLayer);}
function overview(){map.invalidateSize();const padding=innerWidth<600?[38,40]:[52,48];map.fitBounds(regions.getBounds(),{padding,maxZoom:13,animate:false});}
function selectTown(n){selected=n;for(const f of data.features){layers[f.properties.name].setStyle(style(f));markers[f.properties.name].getElement()?.classList.toggle('selected',f.properties.name===n);}$('detail-name').textContent=n;$('detail-type').textContent=n.endsWith('街道')?'街道':'镇';$('detail-group').textContent=amberNames.includes(n)?'黄色分区':'绿色分区';$('detail-group').style.color=colorFor(n);$('detail').hidden=false;}
function clearSelection(){selected=null;$('detail').hidden=true;for(const f of data.features){layers[f.properties.name].setStyle(style(f));markers[f.properties.name].getElement()?.classList.remove('selected');}}
function focusTown(n){map.fitBounds(layers[n].getBounds(),{padding:[40,40],maxZoom:13,animate:true});}
$('reset').onclick=()=>{clearSelection();overview();};$('zoom-in').onclick=()=>map.zoomIn();$('zoom-out').onclick=()=>map.zoomOut();$('detail-close').onclick=clearSelection;$('focus').onclick=()=>selected&&focusTown(selected);
$('layers').onclick=()=>{$('layer-panel').hidden=!$('layer-panel').hidden;$('layers').setAttribute('aria-expanded',String(!$('layer-panel').hidden));};
$('base-toggle').onchange=e=>{if(e.target.checked){base.addTo(map);$('map-status').textContent='街镇边界来自所提供的 GeoJSON';}else{map.removeLayer(base);$('map-status').textContent='纯色分区视图 · 街镇边界来自所提供的 GeoJSON';}};
$('labels-toggle').onchange=e=>{labelsVisible=e.target.checked;labelsVisible?labelLayer.addTo(map):map.removeLayer(labelLayer);};
const updateFills=()=>{for(const f of data.features)layers[f.properties.name].setStyle(style(f));};
$('fill-toggle').onchange=e=>{fillsVisible=e.target.checked;updateFills();};$('opacity').oninput=e=>{opacity=Number(e.target.value)/100;$('opacity-output').textContent=e.target.value+'%';updateFills();};
map.on('click',()=>{clearSelection();$('layer-panel').hidden=true;$('layers').setAttribute('aria-expanded','false');});
$('download').onclick=()=>$('export-dialog').showModal();$('export-close').onclick=()=>$('export-dialog').close();
function save(blob,name){const a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);}
function makeSVG(){const W=2400,H=2000;const bounds=regions.getBounds();const west=bounds.getWest(),east=bounds.getEast(),south=bounds.getSouth(),north=bounds.getNorth();const merc=lat=>Math.log(Math.tan(Math.PI/4+lat*Math.PI/360));const dx=(east-west)*Math.PI/180,dy=merc(north)-merc(south);const s=Math.min(1960/dx,1470/dy),left=(W-dx*s)/2,top=250;const project=p=>[left+(p[0]-west)*Math.PI/180*s,top+(merc(north)-merc(p[1]))*s];let paths='',labels='';for(const f of data.features){const n=f.properties.name,polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;let d='';for(const poly of polys)for(const ring of poly){d+=ring.map((p,i)=>{const q=project(p);return(i?'L':'M')+q[0].toFixed(2)+','+q[1].toFixed(2);}).join('')+'Z';}paths+=`<path d="${d}" fill="${fillFor(n)}" fill-opacity=".85" stroke="${colorFor(n)}" stroke-width="3" stroke-linejoin="round" fill-rule="evenodd"/>`;const [x,y]=project(anchors[n]);const pointColor=amberNames.includes(n)?'#e5ae3a':'#20aa91';labels+=`<g transform="translate(${x},${y})"><circle cx="0" cy="-30" r="21" fill="none" stroke="${pointColor}" stroke-opacity=".2" stroke-width="2"/><circle cx="0" cy="-30" r="14" fill="${pointColor}" stroke="#ffffff" stroke-width="3"/><text y="52" text-anchor="middle" font-size="31" font-weight="600" fill="#294f3e">${n}</text></g>`;}
return`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="2400" height="2000" fill="#f8fbf8"/><g font-family="PingFang SC, Microsoft YaHei, sans-serif"><text x="130" y="130" fill="#264b3b" font-size="52" font-weight="600">平湖市 · 街镇分区图</text><text x="134" y="190" fill="#8c9e90" font-size="25" letter-spacing="3">浙江省嘉兴市 / 8 个街镇 / 不含乍浦镇</text>${paths}${labels}<g transform="translate(2200,120)"><text x="0" y="-10" font-size="26" text-anchor="middle" fill="#5c7a66">N</text><path d="M0 10 18 80 0 62Z" fill="#365f49"/><path d="M0 10-18 80 0 62Z" fill="#b7cdbd"/></g><g transform="translate(135,1830)"><rect width="28" height="28" rx="5" fill="#b9e8c7" stroke="#5aad86"/><text x="45" y="23" font-size="25" fill="#52775f">绿色分区 · 5 个街镇</text><rect x="400" width="28" height="28" rx="5" fill="#ffdf93" stroke="#dfb250"/><text x="445" y="23" font-size="25" fill="#52775f">黄色分区 · 3 个街镇</text><text x="0" y="85" font-size="20" fill="#94a697">边界来源：用户提供的 330482.geojson · 分组依据：参考图二 · 仅作分区展示</text></g></g></svg>`;}
function downloadAsset(path,name){const a=document.createElement('a');a.href=path;a.download=name;a.click();}
$('export-svg').onclick=()=>downloadAsset('exports/平湖市街镇分区图.svg','平湖市街镇分区图.svg');
$('export-png').onclick=()=>downloadAsset('exports/平湖市街镇分区图.png','平湖市街镇分区图.png');
let toastTimer;function showToast(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,4000);}
overview();
for(const f of data.features){const n=f.properties.name;const el=layers[n].getElement();el.setAttribute('tabindex','0');el.setAttribute('role','button');el.setAttribute('aria-label',n+'分区');el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectTown(n);}});}
let resizeTimer;window.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(overview,150);});overview();
