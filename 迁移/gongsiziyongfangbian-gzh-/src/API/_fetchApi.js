import Vue from 'vue'
import axios from 'axios'
import router from '@/router'
import { Toast } from 'vant';
import store from '@/store'
import {clearLoginInfo} from '@/utils/index'
// 创建axios实例
const fetchApi = axios.create({
  // baseUrl:SITE['baseUrl'],
  timeout: 1000 * 10,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json;charset=utf-8'
  }
}) 

// request拦截器
fetchApi.interceptors.request.use(config => {
  config.headers['token'] = store.state.user.token||''
  return config
}, error => {
  return Promise.reject(error)
})

// response拦截器
fetchApi.interceptors.response.use(response => {
  let { data } = response||{};
  if (data && data.rsCode && data.rsCode == 'B000022') { // token失效code
    // router.push({ name: 'login' })
    Toast('登录信息失效');
    clearLoginInfo() //清楚登陆信息
    return
  }
  // if (data && data.rsCode && data.rsCode !== 'AAAAAAA') { // 接口失败
  //   Toast(data.rsMsg||'接口错误');
  // }
  return data
}, error => {
  var errorMsg = ''
  var errCode = ''
  try {
    errorMsg = error.response.data.rsMsg
    errCode = error.response.data.rsCode
  } catch (error) {}
  // Toast(errorMsg||'接口错误');
  var msg={
    rsCode:errCode,
    rsMsg:errorMsg || '请求失败'
  }
  if (errCode && errCode == 'B000022') { // token失效code
    // router.push({ name: 'login' })
    Toast('登录信息失效');
    clearLoginInfo() //清楚登陆信息
    return 
  }
  // return Promise.reject(error)
  return Promise.resolve(msg)

})

export default fetchApi
