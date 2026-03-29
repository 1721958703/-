// 转账
import fetchApi from '../_fetchApi'
import requestParam from '../_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']

//获取对方用户信息
export function queryAcctInfo4Transfer(params = {}) {
  var url = `${BaseUrl}/webapi/icm/app/queryAcctInfo4Transfer`
  return fetchApi({
    url: url,
    method: 'post',
    data: requestParam(params)
  })
}

//获取历史人
export function getQueryTransferList(params = {}) {
  var url = `${BaseUrl}/webapi/icm/app/queryTransferList`
  return fetchApi({
    url: url,
    method: 'post',
    data: requestParam(params)
  })
}
//转账
export function transfer(params = {}) {
  var url = `${BaseUrl}/webapi/icm/app/transfer`
  return fetchApi({
    url: url,
    method: 'post',
    data: requestParam(params)
  })
}