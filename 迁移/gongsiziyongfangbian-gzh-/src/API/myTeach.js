import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']

//在教课程列表
export function getTeacherCourseList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/teacher/getTeacherCourseList`,
      method: 'post',
      data: requestParam(params)
  })
}
//在教班级
export function getClassList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/teacher/getTeacherClassList`,
      method: 'post',
      data: requestParam(params)
  })
}

//教师批阅列表
export function getCheckCourseList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/teacher/getCheckCourseList`,
      method: 'post',
      data: requestParam(params)
  })
}

//教师作业批阅 人/课时下面的作答题目
export function geStuLessonWorkById(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/teacher/geStuLessonWorkById`,
      method: 'post',
      data: requestParam(params)
  })
}
//教师作业批阅查看
export function getCheckCourseById (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/eam/app/teacher/getCheckCourseById`,
    method: 'post',
    data: requestParam(params)
})
}
//教师作业批阅提交
export function updateCheckCourse (params) {
    return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/teacher/updateCheckCourse`,
      method: 'post',
      data: requestParam(params)
  })
  }