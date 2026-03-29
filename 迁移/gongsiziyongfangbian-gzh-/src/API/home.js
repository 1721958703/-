import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const BaseUrl = SITE['baseUrl']
//主页配置
export function getMenuPageSetList (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/icm/app/getMenuPageSetList`,
    method: 'post',
    data: requestParam(params)
  })
}
//系统通知
export function getAdpicList (params) {
  return fetchApi({
    url: `${BaseUrl}/icm/applet/getAdpicList.do`,
    method: 'post',
    data: requestParam(params)
  })
}
//轮播图
export function getAppList (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/sam/adpicture/getAppLists`,
    method: 'post',
    data: requestParam(params)
})
 
}
//班级通知列表
export function getList (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/classNotice/getList`,
    method: 'post',
    data: requestParam(params)
})
 
}
//班级通知详情
export function getDataById (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/classNotice/getDataById`,
    method: 'post',
    data: requestParam(params)
})
 
}
//我的成绩
export function getScoreList (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/score/getList`,
    method: 'post',
    data: requestParam(params)
})
  
}
//班级成员
export function getListByParam (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/classMember/getListByParam`,
    method: 'post',
    data: requestParam(params)
})
 
}
//班级相册列表
export function getAlbumList (params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/classAlbum/getList`,
    method: 'post',
    data: requestParam(params)
})
  
}
//班级相册详情
export function getAlbumById(params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/classAlbumFile/getDataById`,
    method: 'post',
    data: requestParam(params)
})
 
}
//课表日期
export function getTermInfo(params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/courseSchedule/getTermInfo`,
    method: 'post',
    data: requestParam(params)
})
  
}
//课表内容
export function courseSchedule(params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/courseSchedule/getListByParam`,
    method: 'post',
    data: requestParam(params)
})
 
}
//课表时间
export function getTimeInfo(params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/courseSchedule/getTimeInfo`,
    method: 'post',
    data: requestParam(params)
})

}


//班级圈
//班级圈列表
export function getPageList(params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/classCircle/getPageList`,
    method: 'post',
    data: requestParam(params)
})

}

//添加班级圈
export function addData(params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/classCircle/addData`,
    method: 'post',
    data: requestParam(params)
})

}

//点赞班级圈
export function addLikeData(params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/classCircleComment/addLikeData`,
    method: 'post',
    data: requestParam(params)
})

}

//评论班级圈
export function addLeaveMsgData(params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/classCircleComment/addLeaveMsgData`,
    method: 'post',
    data: requestParam(params)
})

}
//取消点赞以及删除评论
export function delData(params) {
  return fetchApi({
    url: `${BaseUrl}/webapi/hsm/app/classCircleComment/delData`,
    method: 'post',
    data: requestParam(params)
})

}
    //上传图片
    export function uploadFile (params) {
      var url = `${BaseUrl}/webapi/hsm/base/uploadFile`
     return fetchApi({
      url:url,
      method: 'post',
      headers:{'Content-Type': 'multipart/form-data'},
      data:params
    })
    
  }

