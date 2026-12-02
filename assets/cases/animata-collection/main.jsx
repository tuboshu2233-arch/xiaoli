import React, {useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {MotionConfig} from 'motion/react';
import {Bookmark, Check, Share2, Bell, Layers, LayoutGrid, Settings, RotateCcw} from 'lucide-react';
import AvatarList from './sources/animata/list/avatar-list';
import HoverInteraction from './sources/animata/button/hover-interaction';
import FlipCard from './sources/animata/card/flip-card';
import {CardComment} from './sources/animata/card/card-comment';
import FluidTabs from './sources/animata/navigation/fluid-tabs';
import ShiftTabs from './sources/animata/navigation/shift-tabs';
import ToggleSwitch from './sources/animata/inputs/toggle-switch';
import AnimatedFollowButton from './sources/animata/button/animated-follow-button';
import StatusButton from './sources/animata/button/status-button';
import SwipeButton from './sources/animata/inputs/swipe-button';
import RippleButton from './sources/animata/button/ripple-button';
import SlideArrowButton from './sources/animata/button/slide-arrow-button';
import Duolingo from './sources/animata/button/duolingo';
import DiscloseImage from './sources/animata/image/disclose-image';
import ImagesReveal from './sources/animata/image/images-reveal';
import Spinner from './sources/animata/loading/spinner';
import Counter from './sources/animata/text/counter';
import {AnimatedTimeline} from './sources/animata/list/animatedtimeline';
import ShoppingList from './sources/animata/widget/shopping-list';
import CalendarEvent from './sources/animata/widget/calendar-event';
import SpeedDial from './sources/animata/navigation/speed-dial';
import Progress from './sources/animata/graphs/progress';
import catalog from './catalog.json';
const photo='./media/photo-1525373698358-041e3a460346.jpg';
const avatars=[
 {name:'Alex Chen',position:'产品设计',image:'./media/photo-1633332755192-727a05c4013d.jpg'},
 {name:'Mia Lin',position:'前端开发',image:'./media/photo-1582610285985-a42d9193f2fd.jpg'},
 {name:'Noah Park',position:'体验研究',image:'./media/photo-1530268729831-4b0b9e170218.jpg'},
 {name:'Eva Zhou',position:'设计系统',image:'./media/photo-1438761681033-6461ffad8d80.jpg'}
];
const shoppingItems=[{id:'brief',title:'整理需求'},{id:'design',title:'完成设计',checked:true},{id:'review',title:'预约评审'}];
const timelineEvents=[{id:'1',title:'需求确认',description:'方向与范围',date:'09:00'},{id:'2',title:'设计评审',description:'体验与交互',date:'11:30'},{id:'3',title:'交付上线',description:'检查与验收',date:'16:00'}];
const themeTimeline={lineColor:'var(--preview-border)',activeLineColor:'var(--preview-cyan)',dotColor:'var(--preview-border)',activeDotColor:'var(--preview-cyan)',dotSize:'1.05rem',titleColor:'var(--preview-ink)',activeTitleColor:'var(--preview-cyan)',descriptionColor:'var(--preview-muted)',dateColor:'var(--preview-muted)'};
function InteractionSurface({className='',children,label}){
 const [active,setActive]=useState(false);
 return <div role="button" tabIndex={0} aria-label={label} aria-pressed={active} className={`interaction-surface ${active?'is-active':''} ${className}`} onClick={()=>setActive(v=>!v)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setActive(v=>!v)}}}>{children}</div>;
}
function BrandIcons(){
 return <div className="brand-row">{['Figma','GitHub','Framer'].map(title=><div key={title} className="brand-target" tabIndex={0} aria-label={`显示 ${title} 图标`} onFocus={e=>e.currentTarget.firstElementChild.dispatchEvent(new MouseEvent('mouseover',{bubbles:true}))} onBlur={e=>e.currentTarget.firstElementChild.dispatchEvent(new MouseEvent('mouseout',{bubbles:true,relatedTarget:document.body}))}><HoverInteraction title={title} size="3"/></div>)}</div>;
}
function TabsDemo({shift=false}){
 const [selected,setSelected]=useState(0),Tabs=shift?ShiftTabs:FluidTabs;
 const labels=['概览','内容','设置'];
 return <div className={`stack ${shift?'shift-tabs-demo':'fluid-tabs-demo'}`}><Tabs activeIndex={selected} onActiveIndexChange={setSelected}><Tabs.List aria-label="内容分类">{labels.map((label,i)=><Tabs.Tab key={label} label={label}>{!shift&&<Tabs.Icon>{i===0?<LayoutGrid/>:i===1?<Layers/>:<Settings/>}</Tabs.Icon>}<Tabs.Label>{label}</Tabs.Label></Tabs.Tab>)}</Tabs.List></Tabs><div role="tabpanel" className="tab-output"><span className="output-dot"/>{labels[selected]}</div></div>;
}
function ToggleDemo(){const [on,setOn]=useState(false);return <div className="stack"><ToggleSwitch onChange={setOn}/><output className="subtle">{on?'已开启':'已关闭'}</output></div>}
function SpinnerDemo(){const [paused,setPaused]=useState(false);return <div className="stack"><div role="status" aria-label={paused?'加载已暂停':'正在加载'} className={paused?'spinner-demo paused':'spinner-demo'}><Spinner/></div><button className="secondary" onClick={()=>setPaused(v=>!v)}>{paused?'继续':'暂停'}</button></div>}
function CounterDemo(){const [value,setValue]=useState(1280);return <div className="stack"><Counter targetValue={value}/><button className="secondary" onClick={()=>setValue(v=>v+120)}>增加 120</button></div>}
function TimelineDemo(){const [selected,setSelected]=useState('');return <div className="timeline-demo"><AnimatedTimeline events={timelineEvents} styles={themeTimeline} onEventClick={e=>setSelected(e.title)}/><output className="subtle" aria-live="polite">{selected||'选择一个节点'}</output></div>}
function CalendarDemo(){const [next,setNext]=useState(false);const events=next?[{title:'同步进度',time:'10:00 – 10:30',variant:'cyan'},{title:'组件交付',time:'14:00 – 15:00',variant:'violet'}]:[{title:'设计评审',time:'10:00 – 10:45',variant:'violet'},{title:'团队午餐',time:'12:30 – 13:15',variant:'cyan'},{title:'版本检查',time:'15:00 – 16:00',variant:'emerald'}];return <div className="stack"><CalendarEvent key={String(next)} date={new Date(2026,11,next?3:2)} events={events}/><button className="secondary" onClick={()=>setNext(v=>!v)}>{next?'前一天':'后一天'}</button></div>}
function SpeedDemo(){const [message,setMessage]=useState('');const actions=[{key:'save',label:'收藏',icon:<Bookmark/>,action:()=>setMessage('已收藏')},{key:'done',label:'完成',icon:<Check/>,action:()=>setMessage('已标记完成')},{key:'notify',label:'提醒',icon:<Bell/>,action:()=>setMessage('已设置提醒')}];return <div className="speed-demo"><SpeedDial direction="up" actionButtons={actions} triggerLabel="展开快捷操作"/><output aria-live="polite" className="subtle speed-output">{message||'快捷操作'}</output></div>}
function ProgressDemo(){const [value,setValue]=useState(30);return <div className="progress-demo stack"><div className="progress-top"><span>处理中</span><output>{value}%</output></div><div className="w-full group/progress"><Progress progress={value} filledClassName="bg-primary" emptyClassName="bg-foreground/10"/></div><button className="secondary" onClick={()=>setValue(v=>v>=100?0:Math.min(100,v+20))}>{value>=100?'重新开始':'推进'}</button></div>}
function FlipDemo(){return <InteractionSurface label="翻转卡片" className="flip-demo"><FlipCard className="w-60 aspect-[5/6]"><FlipCard.Front className="face-panel"><Layers size={42} strokeWidth={1.2}/><strong>设计系统</strong><span>悬停翻面</span></FlipCard.Front><FlipCard.Back className="face-panel back-panel"><Check size={36}/><strong>一致的体验</strong><span>从基础组件开始</span></FlipCard.Back></FlipCard></InteractionSurface>}
function HoverButton({type}){const [message,setMessage]=useState('');return <div className={`stack hover-button-demo ${message?'is-active':''}`}>{type==='swipe'?<SwipeButton firstText="继续探索" secondText="准备好了" firstClass="bg-card text-foreground" secondClass="bg-primary text-white" onClick={()=>setMessage('已准备')}/>:type==='slide-arrow'?<SlideArrowButton text="下一步" primaryColor="var(--preview-blue)" onClick={()=>setMessage('已继续')}/>:<RippleButton onClick={()=>setMessage('已选择')}>选择项目</RippleButton>}<output aria-live="polite" className="subtle action-output">{message}</output></div>}
function Demo({name}){
 switch(name){
 case 'avatars':return <AvatarList items={avatars} size="md"/>;
 case 'hover-icons':return <BrandIcons/>;
 case 'flip-card':return <FlipDemo/>;
 case 'comment':return <InteractionSurface label="显示评论回复" className="comment-demo"><CardComment commenter="Alex" replier="Mia"/></InteractionSurface>;
 case 'fluid-tabs':return <TabsDemo/>;
 case 'shift-tabs':return <TabsDemo shift/>;
 case 'toggle':return <ToggleDemo/>;
 case 'follow':return <AnimatedFollowButton initialText="＋ 关注" changeText="✓ 已关注" animationType="up-to-down" className="bg-primary text-white" changeTextClassName="bg-card text-foreground"/>;
 case 'status':return <StatusButton/>;
 case 'swipe':case 'ripple':case 'slide-arrow':return <HoverButton type={name}/>;
 case 'press':return <Duolingo/>;
 case 'disclose':return <DiscloseImage src={photo} alt="笔记本电脑上的代码" doorClassName="bg-primary"/>;
 case 'images-reveal':return <div className="images-demo"><ImagesReveal/></div>;
 case 'spinner':return <SpinnerDemo/>;
 case 'counter':return <CounterDemo/>;
 case 'timeline':return <TimelineDemo/>;
 case 'shopping':return <ShoppingList title="今日清单" items={shoppingItems}/>;
 case 'calendar':return <CalendarDemo/>;
 case 'speed-dial':return <SpeedDemo/>;
 case 'progress':return <ProgressDemo/>;
 default:return null;
 }
}
function App(){
 const readHash=()=>location.hash.slice(1).replace(/^animata-/,'')||'avatars';
 const [name,setName]=useState(readHash),[revision,setRevision]=useState(0);
 useEffect(()=>{const change=()=>{setName(readHash());setRevision(v=>v+1)};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[]);
 const entry=catalog.find(x=>x.id==='animata-'+name);
 useEffect(()=>{document.title=entry?entry.title+' · Animata':'Animata';document.documentElement.dataset.case=name;},[entry,name]);
 if(!entry)return <div className="missing">案例不存在</div>;
 return <MotionConfig reducedMotion="user"><div className="preview-shell"><header className="preview-top"><span>{entry.title}</span><button className="reset" aria-label="重置案例" title="重置 / 重播" onClick={()=>setRevision(v=>v+1)}><RotateCcw size={15}/><span>重置</span></button></header><main id="stage" key={name+'-'+revision} data-case={name}><Demo name={name}/></main><footer>{entry.caption}</footer></div></MotionConfig>;
}
createRoot(document.getElementById('root')).render(<App/>);
