import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//获取购物车列表
export function getCarList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/cart/getCartList`,
      method: 'post',
      data: requestParam(params)
  })
}

//删除购物车
export function delCar (params) {
  var url = `${BaseUrl}/webapi/eam/app/cart/deleteCart`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}
//获取云缴费的url地址
export function getFeeUrl (params) {
  var url = `${BaseUrl}/webapi/eam/app/order/addData`
 return fetchApi({
  url:url,
  method: 'post',
  data: requestParam(params)
})
}

