import fetchApi from '../_fetchApi'
import requestParam from '../_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//获取付款码
export function userPayCodeAdd (params={}) {
  var url = `${BaseUrl}/webapi/icm/appPay/userPayCodeAdd`
  return fetchApi({
    url:url,
    method: 'post',
    data: requestParam(params)
  })
}
//轮询获取状态
 export function findqrcbycode (params={}) {
   var url = `${BaseUrl}/webapi/icm/appPay/getPushData`
  //  var url = `http://114.255.114.204:22445/webapi/icm/appPay/getPushData`
  return fetchApi({
    url:url,
    method: 'post',
    data: requestParam(params)
  })
}