
import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const baseUrl = SITE['baseUrl']

//用户 进入程序 或登录后 发送一次 用于记录信息
export function sendMsgDate(params){
    var url = `${baseUrl}/icm/applet/sendMsgDate.do`
    return fetchApi({
     url:url,
     method: 'post',
     data: requestParam(params)
   })
  }
  