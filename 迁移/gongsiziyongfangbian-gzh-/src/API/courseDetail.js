import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//获取课程基本信息
export function getInfo(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/course/getInfo`,
      method: 'post',
      data: requestParam(params)
  })
}

//获取课程老师信息
export function getTeacherList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/course/getTeacherList`,
      method: 'post',
      data: requestParam(params)
  })
}

//获取课程章节信息
export function getChapter(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/course/getChapter`,
      method: 'post',
      data: requestParam(params)
  })
}

//获取课程评价列表
export function getEvalList (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/eam/app/course/getEvalList`,
    method: 'post',
    data: requestParam(params)
})
}
//发布评价
export function addEvaluation (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/eam/app/student/addEvaluation`,
    method: 'post',
    data: requestParam(params)
})
}
//获取课程作业信息
export function getCourseLessonWorkList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/course/getCourseLessonWorkListv`,
      method: 'post',
      data: requestParam(params)
  })
}

//获取课程学习人员
export function getCourseStudentList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/course/getCourseStudentList`,
      method: 'post',
      data: requestParam(params)
  })
}

//加入购物车
export function addCart(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/cart/addCart`,
      method: 'post',
      data: requestParam(params)
  })
}

//购物车商品总数
export function getCartList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/cart/getCartList`,
      method: 'post',
      data: requestParam(params)
  })
}

//点击课时更新状态
export function addStudentRecord(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/course/addStudentRecord`,
      method: 'post',
      data: requestParam(params)
  })
}
//获取课时下的数据
export function getCourseLessonIntr(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/course/getCourseLessonIntr`,
      method: 'post',
      data: requestParam(params)
  })
}
//作业相关
//获取作业信息
export function getLessonWorkList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/course/getLessonWorkList`,
      method: 'post',
      data: requestParam(params)
  })
}
//作业查看
export function getCourseWorkResult(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/student/getCourseWorkResult`,
      method: 'post',
      data: requestParam(params)
  })
}
//学生提交作业
export function addOrUpdateWorkAnswer(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/student/addOrUpdateWorkAnswer`,
      method: 'post',
      data: requestParam(params)
  })
}
//作业正确错误数字显示
export function getCourseLessonNumView(params) {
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
