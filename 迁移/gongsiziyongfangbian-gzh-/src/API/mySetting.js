import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//用户基本信息
export function queryAcctByCustNo (params) {
  var url = `${BaseUrl}/icm/applet/queryAcctByCustNo.do`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}
//修改头像
export function updatePhoto (params) {
  var url = `${BaseUrl}/webapi/icm/app/updateprofile`
 return fetchApi({
  url:url,
  method: 'post',
  headers:{'Content-Type': 'multipart/form-data'},
  data:params
})
}
//修改登录密码
export function updateLoginPwd (params) {
  var url = `${BaseUrl}/icm/applet/updateLoginPwd.do`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}
//修改消费密码
export function updateConsumePwd (params) {
  var url = `${BaseUrl}/icm/applet/updateConsumePwd`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}
//修改昵称
export function modifyNickName (params) {
  var url = `${BaseUrl}/icm/applet/modifyNickName.do`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}