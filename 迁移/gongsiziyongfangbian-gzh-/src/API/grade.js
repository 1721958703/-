import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//班级详情
//搜索班级
export function getSearchClassesList (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/eam/app/index/getSearchClassesList`,
    method: 'post',
    data: requestParam(params)
})
  
}
//获取班级基本信息
export function getInfo(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/class/getInfo`,
      method: 'post',
      data: requestParam(params)
  })
}
//获取班级课程信息
export function getClassCourseList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/class/getClassCourseList`,
      method: 'post',
      data: requestParam(params)
  })
}

//获取班级学习人员
export function getClassStudentList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/class/getClassStudentList`,
      method: 'post',
      data: requestParam(params)
  })
}

//获取班级老师
export function getClassTeacherList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/class/getClassTeacherList`,
      method: 'post',
      data: requestParam(params)
  })
}
//立即加入
export function addStudentClass (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/eam/app/class/addStudentClass`,
    method: 'post',
    data: requestParam(params)
})
}
