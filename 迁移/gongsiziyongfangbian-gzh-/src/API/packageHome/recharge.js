import fetchApi from '../_fetchApi'
import requestParam from '../_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
  //充值时先创建订单
  export function createLoadOrder (params={}) {
    var url = `${BaseUrl}/webapi/icm/app/load`
    return fetchApi({
      url:url,
      method: 'post',
      data: requestParam(params)
    })
 }
   //查询回调
   export function gethbloadStatus (params={}) {
    var url = `${BaseUrl}/webapi/icm/app/gethbloadStatus`
    return fetchApi({
      url:url,
      method: 'post',
      data: requestParam(params)
    })
 }
 