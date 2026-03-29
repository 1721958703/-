import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//系统通知
export function noticeList(params) {
  return fetchApi({
      url: `${BaseUrl}/icm/applet/noticeList.do`,
      method: 'post',
      data: requestParam(params)
  })
}

//系统通知详情
export function noticeDetail(params) {
  return fetchApi({
      url: `${BaseUrl}/icm/applet/noticeDetail.do`,
      method: 'post',
      data: requestParam(params)
  })
}
