import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//学习任务列表
export function getCourseTaskList (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/eam/app/student/getCourseTaskList`,
    method: 'post',
    data: requestParam(params)
})
  
}
//学习任务课时
export function getCourseLessonTaskList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/student/getCourseLessonTaskList`,
      method: 'post',
      data: requestParam(params)
  })
}
//我的课程列表
export function getMyCourseList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/student/getMyCourseList`,
      method: 'post',
      data: requestParam(params)
  })
}

//我的班级
export function getMyClassesList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/student/getMyClassesList`,
      method: 'post',
      data: requestParam(params)
  })
}

//我的成绩
export function getScoreList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/student/getScoreList`,
      method: 'post',
      data: requestParam(params)
  })
}
//我的作业列表 课程
export function getMyAnswerCourseList (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/eam/app/student/getMyAnswerCourseList`,
    method: 'post',
    data: requestParam(params)
})
}
//我的作业列表 课程下的课时
export function getCourseLessonForWorkAnswerList (params) {
    return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/student/getCourseLessonForWorkAnswerList`,
      method: 'post',
      data: requestParam(params)
  })
  }
//我的作业列表 获取课程作业信息
export function getLessonWorkList (params) {
    return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/course/getLessonWorkList`,
      method: 'post',
      data: requestParam(params)
  })
  }
  //作业正确错误数字显示
export function getCourseLessonNumView (params) {
    return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/student/getCourseLessonNumView`,
      method: 'post',
      data: requestParam(params)
  })
  }
  //重新练习，清空以前的提交作业数据
export function updateReDoWork (params) {
    return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/student/updateReDoWork`,
      method: 'post',
      data: requestParam(params)
  })
  }