import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ConfigProvider, Button} from 'antd';
import zhCN from 'antd/es/locale/zh_CN';
import 'moment/locale/zh-cn';
import AvatarDemo from '../examples/avatar.tsx';
import BadgeDemo from '../examples/badge.tsx';
import CalendarDemo from '../examples/calendar.tsx';
import CardDemo from '../examples/card.tsx';
import CommentDemo from '../examples/comment.tsx';
import DescriptionsDemo from '../examples/descriptions.tsx';
import ImageDemo from '../examples/image.tsx';
import './official-demo.css';
import './style.css';
const examples={
 avatar:{name:'头像 · 字符自适应',component:AvatarDemo,hint:'点击 ChangeUser 切换头像字符，点击 changeGap 调整字符与边缘的距离。'},
 badge:{name:'徽标 · 数字滚动与提示点',component:BadgeDemo,hint:'点击 + / − 或随机数，观察徽标数字的滚动过渡；开关控制提示点。'},
 calendar:{name:'日历 · 通知事项与月年切换',component:CalendarDemo,hint:'切换年月、选择日期，或切到年度视图查看月份汇总。'},
 card:{name:'卡片 · 页签内容切换',component:CardDemo,hint:'切换两张卡片中的页签，观察选中指示与内容联动。'},
 comment:{name:'评论 · 回复编辑与提交反馈',component:CommentDemo,hint:'输入一条示例评论并提交，查看按钮加载和回复列表插入。仅保存在当前页面。'},
 descriptions:{name:'描述列表 · 信息密度切换',component:DescriptionsDemo,hint:'选择 default / middle / small，对照有边框与无边框详情区的密度变化。'},
 image:{name:'图片 · 多图预览与缩放',component:ImageDemo,hint:'点击任意图片打开预览，使用工具栏缩放、旋转，或切换下一张。'}
};
const key=document.body.dataset.demo||'avatar',entry=examples[key]||examples.avatar,Demo=entry.component;
function Scene(){const [revision,setRevision]=useState(0);return <ConfigProvider locale={zhCN}><main className={`collection demo-${key}`}><header><div><span className="eyebrow">ANT DESIGN · OFFICIAL EXAMPLE</span><h1>{entry.name}</h1></div><Button size="small" onClick={()=>setRevision(v=>v+1)}>重置示例</Button></header><p className="hint">{entry.hint}</p><section className="demo-area" aria-label={entry.name}><div className="demo-canvas"><Demo key={revision}/></div></section><footer><span>官方开源组件示例 · 4.24.16 · MIT</span><a href={`https://4x.ant.design/components/${key}-cn/`} target="_blank" rel="noreferrer">查看官方来源 ↗</a></footer></main></ConfigProvider>}
createRoot(document.getElementById('root')).render(<Scene/>);
