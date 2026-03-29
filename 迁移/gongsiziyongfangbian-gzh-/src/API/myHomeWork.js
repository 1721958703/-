import fetchApi from './_fetchApi'
import requestParam from './_requestParam'

const SITE = require('SITE')
const baseUrl = SITE['baseUrl']
//获取学校下的我的作业列表
export function getList (params) {
  var url = `${baseUrl}/webapi/hsm/app/classesHomework/getList`
 return fetchApi({
   url:url,
   method: 'post',
   data: requestParam(params)
 })
}
//查看待完成作业内容
export function getDataById (params) {
    var url = `${baseUrl}/webapi/hsm/app/classesHomework/getDataById`
   return fetchApi({
     url:url,
     method: 'post',
     data: requestParam(params)
   })
  }
 //查看完成的作业内容
export function getCompletedById (params) {
    var url = `${baseUrl}/webapi/hsm/app/classesHomework/getCompletedById`
   return fetchApi({
     url:url,
     method: 'post',
     data: requestParam(params)
   })
  }
  //提交作业
export function updateStudentData (params) {
    var url = `${baseUrl}/webapi/hsm/app/classesHomework/updateStudentData`
   return fetchApi({
     url:url,
     method: 'post',
     data: requestParam(params)
   })
  }
    //上传附件
export function uploadFile (params) {
    var url = `${baseUrl}/webapi/hsm/base/uploadFile`
   return fetchApi({
    url:url,
    method: 'post',
    headers:{'Content-Type': 'multipart/form-data'},
    data:params
  })
  
}

