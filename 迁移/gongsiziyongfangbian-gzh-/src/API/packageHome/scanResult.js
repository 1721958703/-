//主扫
import fetchApi from '../_fetchApi'
import requestParam from '../_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//获取商户信息
export function getMerInfoByCode (params={}) {
  var url = `${BaseUrl}/webapi/icm/appPay/accountinfoByTermNo`
  // var url = `http://114.255.114.204:22445/webapi/icm/appPay/accountinfoByTermNo`
 return fetchApi({
  url: url,
  method: 'post',
  data: requestParam(params)
 })
}
//支付
 export function activeScanQRCodeAndPay (params={}) {
   var url = `${BaseUrl}/webapi/icm/appPay/mainOrderPay4ZX`
  //  var url = `http://114.255.114.204:22445/webapi/icm/appPay/mainOrderPay4ZX`
  return fetchApi({
    url: url,
    method: 'post',
    data: requestParam(params)
  })
}