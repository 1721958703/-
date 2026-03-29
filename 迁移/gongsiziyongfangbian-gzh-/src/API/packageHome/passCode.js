import fetchApi from '../_fetchApi'
import requestParam from '../_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//通行码
export function getWgOwnerQrc (params={}) {
  var url = `${BaseUrl}/webapi/wgdoor/getWgOwnerQrc`
  return fetchApi({
    url:url,
    method: 'post',
    data: requestParam(params)
  })
}