import fetchApi from '../_fetchApi'
import requestParam from '../_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
  //获取用户信息 卡片列表
 export function queryAccountList (params={}) {
   var url = `${BaseUrl}/webapi/icm/app/queryAccountList`
   return fetchApi({
    url:url,
    method: 'post',
    data: requestParam(params)
  })
}
  //挂失前 应该是先判断下密码 
  export function validConsumePwdByCustId (params={}) {
    var url = `${BaseUrl}/webapi/icm/validConsumePwdByCustId`
    return fetchApi({
      url:url,
      method: 'post',
      data: requestParam(params)
    })
 }
  //  正式挂失接口
   export function cardReportLoss (params={}) {
    var url = `${BaseUrl}/webapi/icm/app/cardReportLoss`
    return fetchApi({
      url:url,
      method: 'post',
      data: requestParam(params)
    })
 }

   //  解除挂失
   export function activeLossCard (params={}) {
    var url = `${BaseUrl}/webapi/icm/app/relieveLoseCard`
    return fetchApi({
      url:url,
      method: 'post',
      data: requestParam(params)
    })
 }