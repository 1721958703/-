import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const baseUrl = SITE['baseUrl']
//资讯详情
export function getNoticeDetail (params) {
  var url = `${baseUrl}/webapi/eam/app/school/getNoticeDetail`
 return fetchApi({
   url:url,
   method: 'post',
   data: requestParam(params)
 })
}
