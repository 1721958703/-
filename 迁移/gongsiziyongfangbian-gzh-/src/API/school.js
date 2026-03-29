import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//学校搜索

export function getSearchSchoolList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/index/getSearchSchoolList`,
      method: 'post',
      data: requestParam(params)
  })
}
//学校详情
export function getInfo(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/school/getInfo`,
      method: 'post',
      data: requestParam(params)
  })
}
//学校详情中资讯列表
export function getNoticeList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/school/getNoticeList`,
      method: 'post',
      data: requestParam(params)
  })
}

//学校详情中课程类型
export function getCourseType(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/school/getCourseType`,
      method: 'post',
      data: requestParam(params)
  })
}

//学校详情中课程列表
export function getCourseList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/school/getCourseList`,
      method: 'post',
      data: requestParam(params)
  })
}
