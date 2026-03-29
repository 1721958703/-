import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//查询订单列表
export function getOrderList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/order/getOrderList`,
      method: 'post',
      data: requestParam(params)
  })
}

//查询订单详情
export function getOrderDetail(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/order/getOrderDetail`,
      method: 'post',
      data: requestParam(params)
  })
}
//立即支付
export function addOrderPay(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/order/addOrderPay`,
      method: 'post',
      data: requestParam(params)
  })
}
//申请退款
export function addOrderApplyRefund(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/order/addOrderApplyRefund`,
      method: 'post',
      data: requestParam(params)
  })
}
//支付成功返回判断状态接口
export function getRedirectResult (params) {
  var url = `${BaseUrl}/webapi/eam/app/order/getRedirectResult`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}
