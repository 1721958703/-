
import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//发现首页获取学校轮播图图片
export function getAdpicList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/index/getAdpicList`,
      method: 'post',
      data: requestParam(params)
  })
}

//获取推荐教师
export function getTeacherList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/index/getTeacherList`,
      method: 'post',
      data: requestParam(params)
  })
}

//获取推荐课程
export function getRecommandCourseList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/index/getRecommandCourseList`,
      method: 'post',
      data: requestParam(params)
  })
}

//推荐班级
export function getClassesList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/index/getClassesList`,
      method: 'post',
      data: requestParam(params)
  })
}

//搜索课程 
export function getSearchCourseList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/index/getSearchCourseList`,
      method: 'post',
      data: requestParam(params)
  })
}

//附近学校
export function getNearSchoolList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/index/getNearSchoolList`,
      method: 'post',
      data: requestParam(params)
  })
}


//ip定位
export function ipLocation(params) {
  return fetchApi({
      url: `https://apis.map.qq.com/ws/location/v1/ip`,
      method: 'get',
      params: requestParam(params,'get')
  })
}
//主页配置接口
export function getHomePageSetList(params) {
  return fetchApi({
      url: `${BaseUrl}/webapi/eam/app/index/getHomePageSetList`,
      method: 'post',
      data: requestParam(params)
  })
}
