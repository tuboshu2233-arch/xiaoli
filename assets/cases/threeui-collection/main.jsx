import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {CircleButtons} from './runtime/src/shaders/circle-buttons/CircleButtons';
import {ModernToggle} from './runtime/src/shaders/skeuomorphic-toggle/ModernToggle';
import {AnimatedTopDock} from './runtime/src/shaders/animated-top-dock/AnimatedTopDock';
import sliding from './runtime/sliding.html';
import './runtime/threeui.css';
import './runtime/sliding.css';
import './style.css';
const entries={
 'circle-controls':{title:'圆形图标 · 悬停与按压',hint:'悬停或聚焦图标，查看边缘与按下反馈。',category:'悬停'},
 'modern-toggle':{title:'弹簧开关 · 双态切换',hint:'点击开关，观察滑块形变与轻微回弹。',category:'点击切换'},
 'top-dock':{title:'邻近导航 · 跟随伸展',hint:'横向移动指针或使用 Tab，邻近项目会随距离轻微伸展。',category:'导航'},
 'sliding-text':{title:'文字滑移 · 按钮悬停',hint:'悬停时原文字向下退出，替身文字从上方进入。',category:'交互'}
};
function App(){const [key,setKey]=useState(location.hash.slice(1)||'circle-controls'),[revision,setRevision]=useState(0),[status,setStatus]=useState('等待操作');React.useEffect(()=>{const fn=()=>{setKey(location.hash.slice(1)||'circle-controls');setStatus('等待操作');};addEventListener('hashchange',fn);return()=>removeEventListener('hashchange',fn)},[]);const entry=entries[key]||entries['circle-controls'];return <main className="collection"><header><div><span className="eyebrow">THREEUI COMMUNITY</span><h1>{entry.title}</h1></div><button className="restart" onClick={()=>{setRevision(v=>v+1);setStatus('等待操作')}}>重置示例</button></header><p className="hint">{entry.hint}</p><section className={'demo-stage '+key} key={key+revision}>
{key==='circle-controls'&&<div className="circle-row">{[['play','播放'],['plus','添加'],['mail','发送']].map(([variant,label])=><div key={variant}><CircleButtons variant={variant} mode="dark" ariaLabel={label} onClick={()=>setStatus(label+'已触发')}/><span>{label}</span></div>)}</div>}
{key==='modern-toggle'&&<ModernToggle mode="dark" defaultOn={false} label="自动同步" size={.9} onChange={value=>setStatus(value?'自动同步已开启':'自动同步已关闭')}/>}
{key==='top-dock'&&<div className="dock-wrap" onClick={event=>{const button=event.target.closest('button');if(button)setStatus('当前：'+(button.textContent.trim()||button.getAttribute('aria-label')));}}><AnimatedTopDock variant="sable" widthGrowth={12} heightGrowth={10} drop={2}/></div>}
{key==='sliding-text'&&<div className="native-cta" onClick={()=>setStatus('按钮已触发')} dangerouslySetInnerHTML={{__html:sliding}}/>}
</section><footer><span role="status">{status}</span><span>原始源码 · 本站主题适配 · MIT</span></footer></main>}
createRoot(document.getElementById('root')).render(<App/>);
