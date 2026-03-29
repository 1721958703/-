import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

import '@/vantUI'
import "vant/lib/index.less";
import "./vantUI/theme.less";
import 'vant/lib/icon/local.css';


import '@/router/routerEach'
// import { List,Cell, CellGroup,Button,Icon ,Image as VanImage ,Swipe, SwipeItem } from 'vant';

// Vue.use(List,Cell, CellGroup,Button,Icon ,VanImage,Swipe, SwipeItem );
Vue.config.productionTip = false

import priceFormate from '@/components/price-formate'
import loading from '@/components/loading'
Vue.component('priceFormate',priceFormate)
Vue.component('loading',loading)

import  API from './APIPackageMall/index'  //订餐商城专用
Vue.prototype.$API = API                   //订餐商城专用

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
