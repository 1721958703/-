import fetchApi from '../_fetchApi'
import requestParam from '../_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
  //获取限额
  export function getLimit (params={}) {
    var url = `${BaseUrl}/webapi/icm/app/getLimit`
    return fetchApi({
      url:url,
      method: 'post',
      data: requestParam(params)
    })
 }
  //修改限额
 export function consumeLimitModify (params={}) {
   var url = `${BaseUrl}/webapi/icm/app/consumeLimitModify`
   return fetchApi({
    url:url,
    method: 'post',
    data: requestParam(params)
  })
}