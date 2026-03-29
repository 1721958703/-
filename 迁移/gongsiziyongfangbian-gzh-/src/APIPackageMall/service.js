import Vue from 'vue'
const SITE = require('SITE')
let baseUrl=SITE['baseUrl']
import axios from 'axios';
import store from '@/store'
// import qs from 'qs';
// 创建 axios 实例
let service = axios.create({
  baseURL: baseUrl,//请求前缀
  timeout: 30000, // 请求超时时间
  crossDomain: true,//设置cross跨域
  withCredentials: true,//设置cross跨域 并设置访问权限 允许跨域携带cookie信息

})

// 设置 post 默认 Content-Type
service.defaults.headers.post['Content-Type'] = 'application/json;charset=UTF-8';
//service.defaults.headers.post['token'] = store.state.user.token||''
// 添加请求拦截器
service.interceptors.request.use(config => {
  config.headers['token'] = store.state.user.token||''
    //判断请求方式是否为POST，进行转换格式
    // var t = new Date().getTime();
    config.data = {...config.data}
    // config.method === 'post'
    //   ? config.data = qs.stringify({...config.data,t})
    //   : config.params = {...config.params,t};
    // 请求发送前进行处理
    return config
  },
  error => {
    // 请求错误处理
    return Promise.reject(error)
  }
)
// 添加响应拦截器
service.interceptors.response.use(response => {
    let { data } = response;
    return data
  },
  error => {
    Vue.prototype.$toast.clear(true)
    var errorMsg = ''
    var errCode = ''
    try {
      errorMsg = error.response.data.rsMsg
      errCode = error.response.data.rsCode
    } catch (error) {}
    // Toast(errorMsg||'接口错误');
    var msg={
      status:errCode,
      message:errorMsg || '请求失败'
    }
    // return Promise.reject(error)
    return Promise.resolve(msg)
  }
)

/**
  * 向外抛出service
  */
export default service
