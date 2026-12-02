import Vue from 'vue';
import dataV from '@jiaminghi/data-view';
import App from './upstream/src/App.vue';
import './upstream/src/assets/common.less';
Vue.config.productionTip=false;
Vue.use(dataV);
// Keep the official dashboard's desktop canvas while fitting it to an iframe.
const original=Vue.options.components.DvFullScreenContainer;
Vue.component('DvFullScreenContainer',original.extend({methods:{
  initConfig(){this.allWidth=1920;this.dom.style.width='1920px';this.dom.style.height='1080px';},
  setAppScale(){const w=document.body.clientWidth,h=window.innerHeight,s=Math.min(w/1920,h/1080);this.dom.style.transform=`translate(${(w-1920*s)/2}px,${(h-1080*s)/2}px) scale(${s})`;}
}}));
new Vue({render:h=>h(App)}).$mount('#app');
