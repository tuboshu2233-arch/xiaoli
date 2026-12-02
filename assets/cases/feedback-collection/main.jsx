import React from 'react';
import {createRoot} from 'react-dom/client';
import {ConfigProvider,theme as antdTheme} from 'antd';
import zhCN from 'antd/locale/zh_CN';
import EmptyDemo from './sources/empty-config-provider.tsx';
import PopoverDemo from './sources/popover-triggerType.tsx';
import MenuDemo from './sources/menu-inline-collapsed.tsx';
import TabsDemo from './sources/tabs-editable-card.tsx';
import NotificationDemo from './sources/notification-show-with-progress.tsx';
import MessageDemo from './sources/message-thenable.tsx';
import TourDemo from './sources/tour-basic.tsx';
import './style.css';

const demos={
 empty:{title:'全局空状态切换',english:'Empty',hint:'切换 customize 开关；展开空的选择器，查看同一空状态如何在不同组件里复用。',component:EmptyDemo,doc:'https://ant.design/components/empty-cn/'},
 popover:{title:'气泡卡片 · 三种触发',english:'Popover',hint:'分别用鼠标悬停、键盘聚焦和点击触发浮层，观察开合与定位。',component:PopoverDemo,doc:'https://ant.design/components/popover-cn/'},
 menu:{title:'可折叠的侧边导航',english:'Menu',hint:'点击左上方折叠图标，再展开导航项；收起时子菜单改为浮层呈现。',component:MenuDemo,doc:'https://ant.design/components/menu-cn/'},
 tabs:{title:'可增删的卡片标签页',english:'Tabs',hint:'点击加号新增标签，点击关闭图标移除当前页，再切换其他标签。',component:TabsDemo,doc:'https://ant.design/components/tabs-cn/'},
 notification:{title:'带倒计时的通知提醒',english:'Notification',hint:'点击按钮显示通知；第一种悬停会暂停计时，第二种会继续倒计时。',component:NotificationDemo,doc:'https://ant.design/components/notification-cn/'},
 message:{title:'异步操作 · 顺序消息',english:'Message',hint:'点击按钮，依次查看处理中、完成与信息提示；每段由官方消息时间轴接续。',component:MessageDemo,doc:'https://ant.design/components/message-cn/'},
 tour:{title:'聚光式分步引导',english:'Tour',hint:'点击 Begin Tour，从 Upload 开始逐步查看高亮遮罩、步骤浮层与下一步定位。',component:TourDemo,doc:'https://ant.design/components/tour-cn/'}
};
const deepBlueTheme={
 algorithm:antdTheme.darkAlgorithm,
 token:{fontFamily:'Inter,-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif',colorPrimary:'#326fff',colorInfo:'#326fff',colorSuccess:'#19d9cf',colorBgBase:'#031020',colorBgLayout:'#031020',colorBgContainer:'#071a2b',colorBgElevated:'#0b2235',colorText:'#e2edf4',colorTextSecondary:'#5d7a92',colorTextTertiary:'#8ca8bc',colorTextPlaceholder:'#6f8ba1',colorBorder:'rgba(148,188,213,.18)',colorBorderSecondary:'rgba(148,188,213,.14)',borderRadius:7},
 components:{Menu:{darkItemBg:'#071a2b',darkPopupBg:'#0b2235',darkSubMenuItemBg:'#051422',darkItemColor:'#9bb4c8',darkItemSelectedBg:'#173e79',darkItemSelectedColor:'#e2edf4'},Tabs:{cardBg:'#071a2b',itemColor:'#8ca8bc',itemSelectedColor:'#79acff'},Notification:{colorBgElevated:'#0b2235'},Message:{contentBg:'#0b2235'},Tour:{colorBgElevated:'#0b2235'},Popover:{colorBgElevated:'#0b2235'}}
};
// Official static Message methods render in a separate root; carry the same
// provider into that root so the later promise stages retain the dark theme.
ConfigProvider.config({holderRender:children=><ConfigProvider locale={zhCN} theme={deepBlueTheme}>{children}</ConfigProvider>});
function App(){
 const [key,setKey]=React.useState(location.hash.slice(1)||'empty');
 const [revision,setRevision]=React.useState(0);
 React.useEffect(()=>{const change=()=>setKey(location.hash.slice(1)||'empty');addEventListener('hashchange',change);return()=>removeEventListener('hashchange',change)},[]);
 const item=demos[key]||demos.empty,Demo=item.component;
 React.useEffect(()=>{document.title=item.title+' · 官方组件案例'},[item]);
 return <ConfigProvider locale={zhCN} theme={deepBlueTheme}>
  <main className={'collection '+key}><header><div className="eyebrow">ANT DESIGN / OFFICIAL EXAMPLE</div><div className="heading"><h1>{item.title}</h1><button className="restart" onClick={()=>setRevision(revision+1)}>重置示例</button></div><p>{item.hint}</p></header>
  <section className={'demo-stage '+(key==='empty'?'long':'')} aria-label={item.title+'官方组件示例'} key={key+revision}><Demo/></section>
  <footer><span>{item.english} · Ant Design 6.7.2</span><span>官方源码示例 · MIT</span></footer></main>
 </ConfigProvider>
}
createRoot(document.getElementById('root')).render(<App/>);
