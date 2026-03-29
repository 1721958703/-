import Vue from 'vue'
import axios from 'axios'
import router from '@/router'
import { exportDateHand } from '@/utils'
import { Notification } from 'element-ui'
// const SITE = require('SITE')
// 创建axios实例
const service = axios.create({
  // baseUrl:SITE['baseUrl'],
  timeout: 1000 * 30,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json; charset=utf-8'
  }
})

// request拦截器
service.interceptors.request.use(config => {
  config.headers['token'] = Vue.cookie.get('token')
  // console.log(config)
  return config
}, error => {
  return Promise.reject(error)
})
// response拦截器
service.interceptors.response.use(response => {
  let { data } = response || { data: {} };
  if (data && data.code === 401) { // token失效code
    Vue.cookie.delete('token')
    router.push({ name: 'login' })
  }
    //是否为下载文件
    try {
      var isDownload = response.config.isDownload
      if (isDownload) {
        var fileName = response.headers['content-disposition'] || ""
        fileName = fileName.split(';')[1]
        fileName = fileName.substr(fileName.indexOf('=') + 1)
        fileName = decodeURI(fileName)
        if (window.navigator.msSaveOrOpenBlob) {
          //兼容ie
          let blobObject = new Blob([data])
          window.navigator.msSaveOrOpenBlob(blobObject, fileName)
          return
        }
       
        //谷歌等
        exportDateHand(data, fileName)
        return data
      }
    } catch (e) { }
  if (data && data.code && data.code != 200) {
    Notification.error({
      title: "失败",
      message: '失败原因：' + data.message || '接口错误',
    });
  }
  return data

}, error => {
  Notification.error({
    title: "失败",
    message: '接口服务错误',
  });
  return Promise.reject(error)
})

export default service
