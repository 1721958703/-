//缴费 , 非税缴费


import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//缴费管理  缴费列表
 export function getConstList (params) {
   var url = `${BaseUrl}/webapi/icm/paycost/getAppCostList`
  return fetchApi({
    url:url,
    method: 'post',
    data: requestParam(params)
  })
}
//缴费管理  缴费详情
export function getConstInfo (params) {
  var url = `${BaseUrl}/webapi/icm/paycost/getAppCostById`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}
//缴费
// export function updateAppPayInfo (params) {
//   var url = `${BaseUrl}/webapi/icm/paycost/updateAppPayInfo`
//  return fetchApi({
//   url:url,
//   method: 'post',
//   data: requestParam(params)
// })
// }
//缴费
export function getAppPayPage (params) {
  var url = `${BaseUrl}/webapi/icm/paycost/getAppPayPage`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}


//一下为非税缴费
//根据缴费款码  验证码 获取费用详情
export function getAppNonTaxPayUrl (params) {
  var url = `${BaseUrl}/webapi/icm/paycost/getAppNonTaxPayUrl`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}


//获取图片  
export function genPicCodeFee (params) {
  var url = `${BaseUrl}/webapi/icm/paycost/genPicCode`
 return fetchApi({
  url:url,
  method: 'get',
  responseType: 'blob',
  params: requestParam(params,'get')
})
}

//缴费成功返回判断状态接口
export function getCostInfo (params) {
  var url = `${BaseUrl}/webapi/icm/paycost/getCostInfo`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}
