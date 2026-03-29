import router from './index'
import store from '../store'

router.beforeEach((to,form,next)=> {
  // if(!store.state.user.token && localStorage.studentId){
  //   setOpendId()
  // }
  if(to.name=='login' && store.state.user.userInfo.customerId){
    next({name:'login/getUserInfo',replace:true})
    return
  }
   next()
})

router.afterEach((to,from)=> {
  try {
    var title = to.meta.title
    document.title = title || ''
  }catch (e) {}

})




const setOpendId = ()=>{
  var studentId = localStorage.studentId
  var schoolId = localStorage.schoolId
  var customerNo = localStorage.customerNo
  var customerId = localStorage.customerId
  var token = localStorage.token

  var {userInfo} =store.state.user
  userInfo.studentId = studentId
  userInfo.schoolId = schoolId
  userInfo.customerId = customerId
  userInfo.customerNo =  customerNo//res.bindMobile

  store.commit('user/updateUserInfo',userInfo)
  store.commit('user/updateToken',token||'')


}










