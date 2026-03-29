import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//教师搜索
export function getSearchTeacherList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/index/getSearchTeacherList`,
      method: 'post',
      data: requestParam(params)
  })
}
//获取教师基本信息
export function getInfo(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/teacher/getInfo`,
      method: 'post',
      data: requestParam(params)
  })
}

//获取教师课程列表
export function getTeacherCourseList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/teacher/getTeacherCourseList`,
      method: 'post',
      data: requestParam(params)
  })
}
