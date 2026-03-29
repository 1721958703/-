//家庭账户


import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//获取人员列表
 export function getFamilyList (params) {
   var url = `${BaseUrl}/icm/applet/getFamilyList`
  return fetchApi({
    url:url,
    method: 'post',
    data: requestParam(params)
  })
}

//点击切换人员
export function getFamilyInfo (params) {
  var url = `${BaseUrl}/icm/applet/switchUser`
 return fetchApi({
   url:url,
   method: 'post',
   data: requestParam(params)
 })
}

//add人员
export function addFamily (params) {
  var url = `${BaseUrl}/icm/applet/addFamily`
 return fetchApi({
   url:url,
   method: 'post',
   data: requestParam(params)
 })
}