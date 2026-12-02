import React, {useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import CountUp from './.cache/components/CountUp/CountUp.jsx';
import Counter from './.cache/components/Counter/Counter.jsx';
import Stepper, {Step} from './.cache/components/Stepper/Stepper.jsx';
import Dock from './.cache/components/Dock/Dock.jsx';
import PillNav from './.cache/components/PillNav/PillNav.jsx';
import SpotlightCard from './.cache/components/SpotlightCard/SpotlightCard.jsx';
import Stack from './.cache/components/Stack/Stack.jsx';
import Carousel from './.cache/components/Carousel/Carousel.jsx';
import TiltedCard from './.cache/components/TiltedCard/TiltedCard.jsx';
import PixelTransition from './.cache/components/PixelTransition/PixelTransition.jsx';
import ClickSpark from './.cache/components/ClickSpark/ClickSpark.jsx';
import Magnet from './.cache/components/Magnet/Magnet.jsx';
import AccordionGallery from './.cache/components/AccordionGallery/AccordionGallery.jsx';
import LineSidebar from './.cache/components/LineSidebar/LineSidebar.jsx';
import HoldButton from './.cache/components/HoldButton/HoldButton.jsx';
import RubberSegment from './.cache/components/RubberSegment/RubberSegment.jsx';
import SpringCheck from './.cache/components/SpringCheck/SpringCheck.jsx';
import SquishSwitch from './.cache/components/SquishSwitch/SquishSwitch.jsx';
import StatusMark from './.cache/components/StatusMark/StatusMark.jsx';
import SwipeToast from './.cache/components/SwipeToast/SwipeToast.jsx';
import catalog from './catalog.json';
import './style.css';
const art = n => `./media/landscape-${n}.svg`;
const images=[1,2,3,4].map(art);
const titles=['山脊','海岸','林间','星野'];
function Mark({type=0}) {const paths=['M4 5h16v14H4zM4 9h16M8 5v14','M5 5h14v14H5zM8 9h8M8 13h6','M12 3v18M3 12h18M6 6l12 12M6 18 18 6','M6 3h12v18H6zM9 7h6M9 11h6'];return <svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[type%4]}/></svg>}
function Demo({slug}) {
 const [value,setValue]=useState(1280),[message,setMessage]=useState(''),[active,setActive]=useState(0),[selected,setSelected]=useState('周'),[checked,setChecked]=useState(false),[status,setStatus]=useState('pending'),[toast,setToast]=useState(0),[open,setOpen]=useState(false);
 const notice=<p className="result" role="status">{message||' '}</p>;
 switch(slug){
  case 'count-up':return <><div className="metric"><span>累计完成</span><strong><CountUp to={12840} duration={1.5} separator=","/></strong><p>数据进入视口时递增到目标值</p></div></>;
  case 'counter':return <><div className="metric"><span>项目浏览量</span><Counter value={value} fontSize={68} fontWeight={600} textColor="#e2edf4" bounce={0.12} motionBlur={false}/></div><div className="actions"><button onClick={()=>setValue(v=>Math.max(0,v-125))}>− 125</button><button onClick={()=>setValue(v=>v+125)}>＋ 125</button></div></>;
  case 'stepper':return <Stepper width={520} radius={18} accentColor="#19d9cf" backButtonText="上一步" nextButtonText="下一步" completeButtonText="完成" onFinalStepCompleted={()=>setMessage('配置完成')} completedContent={<div className="step-content"><h2>配置完成</h2><p>所有步骤已确认。点击右上角重置，可重新体验。</p></div>} style={{'--stepper-frame':'#071b2b','--stepper-ink':'#e2edf4','--stepper-muted':'#8aa6bb'}}><Step title="基本信息"><div className="step-content"><h2>建立项目</h2><p>先确认项目名称和负责人。</p><label>项目名称<input defaultValue="交互资源库"/></label></div></Step><Step title="展示方式"><div className="step-content"><h2>选择展示方式</h2><p>组件将作为独立预览展示，便于查看交互细节。</p><div className="selection-line"><Mark/><span>独立组件预览</span></div></div></Step><Step title="确认"><div className="step-content"><h2>准备完成</h2><p>确认后进入完成状态；也可以返回修改。</p></div></Step></Stepper>;
  case 'dock':return <div className="dock-stage"><div className="dock-copy"><span className="eyebrow">快速入口</span><h2>{['项目','文档','资源','收件箱'][active]}</h2><p>靠近图标放大，点击切换当前入口。</p></div><Dock items={['项目','文档','资源','收件箱'].map((label,i)=>({label,icon:<Mark type={i}/>,active:i===active,onClick:()=>{setActive(i);setMessage(`已切换到${label}`)}}))} baseItemSize={48} magnification={62} distance={150} gap={9} accentColor="#19d9cf" showBadges={false} style={{'--dock-panel':'#071b2b','--dock-panel-edge':'rgba(148,188,213,.18)'}}/>{notice}</div>;
  case 'pill-nav':return <><PillNav items={['概览','项目','团队','设置'].map(label=>({label}))} layout="joined" hoverEffect="fill" highlightColor="#19d9cf" highlightTextColor="#03202b" barColor="#071b2b" textColor="#e2edf4" bounce={0.12} stretch={0.2} onItemClick={item=>setMessage(`当前页面：${item.label}`)}/>{notice}</>;
  case 'line-sidebar':return <div className="sidebar-stage"><LineSidebar items={['项目概览','资源目录','使用记录','成员管理','项目设置']} accentColor="#19d9cf" textColor="#a8c3d5" markerColor="#28485f" maxShift={12} markerLength={32} itemGap={18} defaultActive={0} onItemClick={(index,label)=>setMessage(`当前页面：${label}`)}/>{notice}</div>;
  case 'spotlight-card':return <div className="card-grid">{['团队资料','工作记录'].map((title,i)=><SpotlightCard key={title} spotlightColor="#19d9cf" intensity={0.12} borderGlow={0.28} proximity={50} flare={false} className="sample-card" style={{background:'#071b2b',color:'#e2edf4'}}><Mark type={i}/><h2>{title}</h2><p>{i?'最近的项目变化和协作动态。':'常用内容集中展示，光斑跟随鼠标。'}</p><button onClick={()=>setMessage(`已打开${title}`)}>查看详情 →</button></SpotlightCard>)}{notice}</div>;
  case 'stack':return <><Stack cards={images.map((src,i)=><img key={src} src={src} alt={titles[i]} draggable={false}/>)} layout="pile" visible={4} spread={0.2} depth={0.2} tilt={5} radius={16} threshold={65} sendToBackOnClick onChange={index=>setMessage(`当前图像：${titles[index]}`)} style={{width:'min(320px,78vw)',height:270}}/>{notice}<p className="helper">点击最上方卡片，或拖动、使用左右方向键切换</p></>;
  case 'carousel':return <><Carousel items={images.map((image,i)=>({image,alt:titles[i],title:titles[i],description:'本地矢量插画 · 可替换为业务图片'}))} baseWidth={420} aspectRatio={1.45} radius={16} effect="slide" arrows indicator="dots" loop onChange={index=>setMessage(`第 ${index+1} / 4 张`)}/>{notice}</>;
  case 'tilted-card':return <><TiltedCard imageSrc={images[0]} altText="山脊矢量插画" captionText="山脊 · 轻微倾斜" containerWidth="min(360px,90vw)" containerHeight="280px" imageWidth="100%" imageHeight="280px" rotateAmplitude={5} scaleOnHover={1.015} glare={0.12} shadow={0.2} parallax={0.1} floating={false} gyroscope={false} showTooltip={false} intro={false}/><p className="helper">鼠标靠近时轻微倾斜，移开恢复</p></>;
  case 'pixel-transition':return <><PixelTransition firstContent={<img src={images[0]} alt="山脊"/>} secondContent={<img src={images[1]} alt="海岸"/>} gridSize={16} pixelColor="#177b9e" pattern="random" pixelAnimation="fade" animationStepDuration={0.35} trigger="click" aspectRatio="4 / 3" className="pixel-demo" onActiveChange={on=>setMessage(`当前图像：${on?'海岸':'山脊'}`)}/>{notice}<p className="helper">点击图片，或聚焦后按 Enter 切换</p></>;
  case 'click-spark':return <><ClickSpark sparkColor="#19d9cf" sparkSize={9} sparkRadius={22} sparkCount={6} sparkWidth={1.5} duration={350} randomness={0.08} glow={0} className="spark-demo"><button className="primary large" onClick={()=>setValue(v=>v+1)}>点击体验 <span>{value-1280}</span></button></ClickSpark><p className="helper">点击按钮，短促线条从点击位置散开</p></>;
  case 'magnet':return <><div className="magnet-demo"><Magnet padding={55} magnetStrength={5} maxOffset={12} scale={1.01}><button className="primary large" onClick={()=>setMessage('已打开项目')}>打开项目 →</button></Magnet></div>{notice}</>;
  case 'accordion-gallery':return <AccordionGallery items={images.map((image,i)=>({image,label:titles[i]}))} height={300} radius={14} defaultIndex={0} accentColor="#19d9cf" overlayColor="#031020" textColor="#e2edf4" parallax={0.1} tilt={0} duration={0.4} grayscale={false} gap={8} expandRatio={0.48} className="gallery-demo"/>;
  case 'hold-button':return <><HoldButton holdTime={1100} releaseTime={180} resetAfter={0} wave={false} glow={false} backgroundColor="#12364b" fillColor="#176c96" textColor="#e2edf4" fillTextColor="#fff" radius={12} doneLabel="已确认" onHold={()=>setMessage('操作已确认')} onTap={()=>setMessage('请持续按住按钮，直到进度填满')}>按住确认</HoldButton>{notice}<p className="helper">按住约 1 秒确认，松开取消；也支持空格键</p></>;
  case 'rubber-segment':return <><RubberSegment items={['日','周','月']} defaultValue="周" onChange={setSelected} trackColor="#071b2b" thumbColor="#19d9cf" textColor="#abc7d9" activeTextColor="#03202b" stretch={35} squash={1} radius={12} aria-label="统计时间范围"/><div className="segment-result"><span>统计范围</span><strong>近一{selected}</strong><p>切换时，选中指示块伸展并落定。</p></div></>;
  case 'spring-check':return <div className="check-demo">{['核对交互流程','准备本地资源','确认展示内容'].map(label=><SpringCheck key={label} label={label} color="#e2edf4" fillColor="#19d9cf" checkColor="#03202b" bounce={0.08} fontSize={17} boxSize={25} boxRadius={7} onChange={()=>setMessage('清单已更新')}/>)}{notice}</div>;
  case 'squish-switch':return <><SquishSwitch label="接收项目提醒" checked={checked} onChange={setChecked} trackColor="#16364b" trackOnColor="#19d9cf" thumbColor="#b4ccda" thumbOnColor="#03202b" width={68} height={34} radius={17} stretch={15} hoverScale={1.01}/><p className="result" role="status">项目提醒{checked?'已开启':'已关闭'}</p></>;
  case 'status-mark':return <><div className="status-line"><StatusMark status={status} label={{pending:'等待处理',running:'正在处理',done:'处理完成',failed:'处理失败'}[status]} color="#77b8e7" doneColor="#19d9cf" errorColor="#f49a9a" size={28} fontSize={18} strike={false}/></div><div className="actions">{[['pending','等待'],['running','处理中'],['done','完成'],['failed','失败']].map(([v,label])=><button key={v} aria-pressed={status===v} onClick={()=>setStatus(v)}>{label}</button>)}</div></>;
  case 'swipe-toast':return <><button className="primary" onClick={()=>{setToast(v=>v+1);setOpen(true);setMessage('')}}>显示通知</button><div className="toast-space">{open&&<SwipeToast key={toast} title="项目已保存" description="最新更改已保存到本地演示。" actionLabel="查看" onAction={()=>setMessage('已打开保存记录')} onClose={()=>{setOpen(false);setMessage('通知已关闭')}} background="#0e2b40" color="#e2edf4" fuseColor="#19d9cf" width={340} inline duration={4500} closeButton pauseOnHover/>}</div>{notice}<p className="helper">悬停暂停倒计时，向下拖动或点击 × 关闭</p></>;
  default:return <p>请选择一个案例。</p>;
 }
}
function App(){const [slug,setSlug]=useState(location.hash.slice(1)||'count-up'),[revision,setRevision]=useState(0);useEffect(()=>{const update=()=>{setSlug(location.hash.slice(1)||'count-up');setRevision(0)};window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[]);const item=catalog.find(item=>item.id===`rb-${slug}`)||catalog[0];return <main data-demo={slug}><header><div><span className="eyebrow">REACT BITS</span><h1>{item.title}</h1><p>{item.caption}</p></div><button className="reset" onClick={()=>setRevision(v=>v+1)}>↻ 重置</button></header><section className={`stage stage--${slug}`} key={`${slug}-${revision}`}><Demo slug={slug}/></section></main>}
createRoot(document.getElementById('root')).render(<App/>);
