const APP = getApp()
let loginUrl = APP.globalData.baseUrl
import {
  fetchApi
} from './http'
//获取班级成员列表
export function getListByParam(params) {
  var url = `${loginUrl}/app/hsm/classMember/getListByParam`
  return fetchApi(url, params)
}
//获取班级通知列表
export function getClassNoticeList(params) {
  var url = `${loginUrl}/app/hsm/classNotice/getList`
  return fetchApi(url, params)
}
//获取班级通知详情
export function getClassNoticeDetail(params) {
  var url = `${loginUrl}/app/hsm/classNotice/getDataById`
  return fetchApi(url, params)
}
//获取班级文档
export function getClassFile(params) {
  var url = `${loginUrl}/app/hsm/classesFile/getList`
  return fetchApi(url, params)
}
//获取班级成绩
export function getClassScore(params) {
  var url = `${loginUrl}/app/hsm/score/getList`
  return fetchApi(url, params)
}
