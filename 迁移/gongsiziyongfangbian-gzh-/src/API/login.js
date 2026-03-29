//登陆 激活 注册  退出都在里面


import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const baseUrl = SITE['baseUrl']
//支付
export function pay (params) {
  var url = `${baseUrl}/webapi/eam/app/order/addData`
 return fetchApi({
   url:url,
   method: 'post',
   data: requestParam(params)
 })
}
//登陆 根据手机号获取机构列表
export function queryOrgByMobile (params) {
  var url = `${baseUrl}/icm/applet/queryOrgByMobile.do`
 return fetchApi({
   url:url,
   method: 'post',
   data: requestParam(params)
 })
}
//登陆 已调
 export function login (params) {
   var url = `${baseUrl}/icm/applet/login.do`
  return fetchApi({
    url:url,
    method: 'post',
    data: requestParam(params)
  })
}
//退出 
export function logout (params) {
  var url = `${baseUrl}/icm/applet/logout.do`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}

//获取图片  
export function genPicCode (params) {
  var url = `${baseUrl}/icm/applet/genPicCode.do`
 return fetchApi({
  url:url,
  method: 'get',
  responseType: 'blob',
  params: requestParam(params,'get')
})
}
//激活忘记密码获取短信验证码 
export function getPhoneCode (params) {
  var url = `${baseUrl}/icm/applet/sendSms.do`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}


//注册 验证 图片验证码，短信验证码
export function checkVerificatonCode (params) {
  var url = `${baseUrl}/icm/applet/checkVerificationCode`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}

//激活 第一步
export function checkConsumePwd (params) {
  var url = `${baseUrl}/icm/applet/checkConsumePwd.do`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}
//激活步骤检查验证码手机验证码正确性 
export function checkPhoneMsg (params) {
  var url = `${baseUrl}/icm/applet/checkSms.do`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}
//正式激活 
export function active (params) {
  var url = `${baseUrl}/icm/applet/activateAccount.do`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}
//忘记密码 正式 提交 
export function resetPwd (params) {
  var url = `${baseUrl}/icm/applet/resetPwd.do`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}
//注册获取学校列表
export function getSchoolList (params) {
  var url = `${baseUrl}/icm/applet/register/getSchoolList`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}

//注册步骤检查验证码手机验证码正确性
// export function checkPhoneMsgReg (params) {
//   var url = `${baseUrl}/getPhoneCode`
//  return fetchApi({
//   url:url,
//   method: 'post',
//   data: requestParam(params)
// })
// }
//正式注册
export function register (params) {
  var url = `${baseUrl}/icm/applet/register`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}