// 交易明细
import fetchApi from '../_fetchApi'
import requestParam from '../_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
  //获取交易历史信息
  export function queryTranList (params={}) {
    var url = `${BaseUrl}/webapi/icm/app/queryTranList`
    return fetchApi({
      url:url,
      method: 'post',
      data: requestParam(params)
    })
 }
   //获取账户类型
   export function getOrgWallet (params={}) {
    var url = `${BaseUrl}/webapi/icm/app/getOrgWallet`
    return fetchApi({
      url:url,
      method: 'post',
      data: requestParam(params)
    })
 }
  //获取交易类型
  export function queryTranTypeList (params={}) {
    var url = `${BaseUrl}/webapi/icm/tranType/queryListApp` //queryList
    return fetchApi({
      url:url,
      method: 'post',
      data: requestParam(params)
    })
 }