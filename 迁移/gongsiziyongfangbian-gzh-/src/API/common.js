//缴费 , 非税缴费


import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//获取后端随机数
 export function getKeyCode (params) {
   var url = `${BaseUrl}/webapi/eam/app/common/getKeyCode`
  return fetchApi({
    url:url,
    method: 'post',
    data: requestParam(params)
  })
}
