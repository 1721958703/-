import Vue from 'vue'
import VueRouter from 'vue-router'
const _import = require('./_import')
Vue.use(VueRouter)
const routes = [
  { path: '/', name: 'login/getUserInfo', component: _import('login/getUserInfo'),meta:{title:'阳光金教育'}},
  { path: '/login', name: 'login', component: _import('login'),meta:{title:'登录'}},
  { path: '/userActive/userActive', name: 'userActive/userActive', component: _import('userActive/userActive'),meta:{title:'激活'}},
  { path: '/layout', name: 'layout', component: _import('layout'),meta:{title:''},
    children:[
      { path: '/home/home', name: 'home/home', component: _import('home/home'),meta:{title:'阳光金教育'}},
      { path: '/found/found', name: 'found/found', component: _import('found/found'),meta:{title:'阳光金教育'}},
      { path: '/me/me', name: 'me/me', component: _import('me/me'),meta:{title:'我的'}},
    ]
  },
  { path: '/nearSchool', name: 'nearSchool', component: _import('nearSchool/index'),meta:{title:'附近学校'}},
  { path: '/schoolDetail', name: 'schoolDetail', component: _import('schoolDetail/index'),meta:{title:''}},
  { path: '/course', name: 'course', component: _import('course/index'),meta:{title:'更多课程'}},
  { path: '/courseSearch', name: 'courseSearch', component: _import('courseSearch/index'),meta:{title:''}},
  { path: '/courseDetail', name: 'courseDetail', component: _import('courseDetail/index'),meta:{title:'课程详情'}},
  { path: '/allMessage', name: 'allMessage', component: _import('allMessage/index'),meta:{title:'所有资讯'}},
  { path: '/messageDetail', name: 'messageDetail', component: _import('messageDetail/index'),meta:{title:'资讯详情'}},
  { path: '/teacher', name: 'teacher', component: _import('teacher/index'),meta:{title:'更多教师'}},
  { path: '/teacherDetail', name: 'teacherDetail', component: _import('teacherDetail/index'),meta:{title:'更多教师'}},
  { path: '/myOrder', name: 'myOrder', component: _import('myOrder/index'),meta:{title:'我的订单'}},
  { path: '/orderDetail', name: 'orderDetail', component: _import('orderDetail/index'),meta:{title:'订单详情'}},
  { path: '/applyRefund', name: 'applyRefund', component: _import('applyRefund/index'),meta:{title:'退款申请'}},
  { path: '/notification', name: 'notification', component: _import('notification/index'),meta:{title:'系统通知'}},
  { path: '/notificationDetail', name: 'notificationDetail', component: _import('notification/notificationDetail/index'),meta:{title:'通知详情'}},
  { path: '/mySetting', name: 'mySetting', component: _import('mySetting/index'),meta:{title:'个人信息'}},
  { path: '/nicknameRevise', name: 'nicknameRevise', component: _import('nicknameRevise/index'),meta:{title:'个人信息'}},
  { path: '/passwordRevise', name: 'passwordRevise', component: _import('passwordRevise/index'),meta:{title:'登录密码修改'}},
  { path: '/buyPassword', name: 'buyPassword', component: _import('buyPassword/index'),meta:{title:'消费密码修改'}},
  { path: '/success', name: 'success', component: _import('success/index'),meta:{title:''}},
  { path: '/paySuccess', name: 'paySuccess', component: _import('paySuccess/index'),meta:{title:''}},
  { path: '/userActive/telphoneActive', name: 'userActive/telphoneActive', component: _import('userActive/telphoneActive'),meta:{title:'激活'},},
  { path: '/userActive/setPassword', name: 'userActive/setPassword', component: _import('userActive/setPassword'),meta:{title:'激活'},},
  { path: '/forgetPasswd/index', name: 'forgetPasswd/index', component: _import('forgetPasswd/index'),meta:{title:'忘记密码'},},
  { path: '/forgetPasswd/forgetPwdPhone', name: 'forgetPasswd/forgetPwdPhone', component: _import('forgetPasswd/forgetPwdPhone'),meta:{title:'忘记密码'},},
  { path: '/forgetPasswd/forgetPwdResetPwd', name: 'forgetPasswd/forgetPwdResetPwd', component: _import('forgetPasswd/forgetPwdResetPwd'),meta:{title:'忘记密码'},},
  { path: '/about', name: 'about', component: _import('about'),meta:{title:'关于'},},
  { path: '/feesManager/feeList', name: 'feesManager/feeList', component: _import('feesManager/feeList'),meta:{title:'缴费管理'},},
  { path: '/feesManager/feeInfo', name: 'feesManager/feeInfo', component: _import('feesManager/feeInfo'),meta:{title:'缴费管理'},},

  { path: '/shopCar', name: 'shopCar', component: _import('shopCar'),meta:{title:'购物车'},},
  { path: '/userRegister', name: 'userRegister', component: _import('userRegister'),meta:{title:'注册'},},
  { path: '/userRegister/regSetPwd', name: 'userRegister/regSetPwd', component: _import('userRegister/regSetPwd'),meta:{title:'注册'},},
  { path: '/feesManager/nonFees/msgCheck', name: 'feesManager/nonFees/msgCheck', component: _import('feesManager/nonFees/msgCheck'),meta:{title:'非税缴费'},},
  { path: '/feesManager/nonFees/nonFeesInfo', name: 'feesManager/nonFees/nonFeesInfo', component: _import('feesManager/nonFees/nonFeesInfo.vue'),meta:{title:'缴费管理'},},
  { path: '/feesManager/nonFees/urlCopy', name: 'feesManager/nonFees/urlCopy', component: _import('feesManager/nonFees/urlCopy.vue'),meta:{title:'非税缴费'},},
  //家庭账户
  { path: '/familyAccount', name: 'familyAccount', component: _import('familyAccount'),meta:{title:'家庭账户'},},
  { path: '/familyAccountAdd', name: 'familyAccountAdd', component: _import('familyAccountAdd'),meta:{title:'添加账户'},},
  

  // 二期 
  { path: '/classMembers', name: 'classMembers', component: _import('home/classMembers'),meta:{title:'班级成员'}},
  { path: '/classPhoto', name: 'classPhoto', component: _import('home/classPhoto'),meta:{title:'班级相册'}},
  { path: '/classPhotoDetail', name: 'classPhotoDetail', component: _import('home/classPhotoDetail'),meta:{title:'班级相册'}},
  { path: '/myTimeTable', name: 'myTimeTable', component: _import('home/myTimeTable'),meta:{title:'我的课表'}},
  { path: '/classScore', name: 'classScore', component: _import('home/classScore'),meta:{title:'我的成绩'}},
  { path: '/classNoticeList', name: 'classNoticeList', component: _import('home/classNoticeList'),meta:{title:'班级通知'}},
  { path: '/classNoticeDetail', name: 'classNoticeDetail', component: _import('home/classNoticeList/classNoticeDetail'),meta:{title:'通知详情'}},
  { path: '/myHomeWork', name: 'myHomeWork', component: _import('home/myHomeWork'),meta:{title:'我的作业'}},
  { path: '/circleClass', name: 'circleClass', component: _import('home/circleClass/index'),meta:{title:'班级圈'}},
  { path: '/newDynamic', name: 'newDynamic', component: _import('home/circleClass/newDynamic'),meta:{title:'新建动态'}},
  { path: '/homeWorkDetail', name: 'homeWorkDetail', component: _import('home/myHomeWork/homeWorkDetail'),meta:{title:'我的作业'}},
  { path: '/grade', name: 'grade', component: _import('grade/index'),meta:{title:'更多班级'}},
  { path: '/gradeDetail', name: 'gradeDetail', component: _import('gradeDetail/index'),meta:{title:'班级详情'}},
  { path: '/myLearn', name: 'myLearn', component: _import('learn/myLearn'),meta:{title:'我的学习'}},
  { path: '/learn/myScore', name: 'learn/myScore', component: _import('learn/myScore'),meta:{title:'我的成绩'}},
  { path: '/learn/learningTasks', name: 'learn/learningTasks', component: _import('learn/learningTasks'),meta:{title:'学习任务'}},
  { path: '/learn/myCourse', name: 'learn/myCourse', component: _import('learn/myCourse'),meta:{title:'我的课程'}},
  { path: '/learn/myClass', name: 'learn/myClass', component: _import('learn/myClass'),meta:{title:'我的班级'}},
  { path: '/learn/myHomeWork', name: 'learn/myHomeWork', component: _import('learn/myHomeWork'),meta:{title:'我的作业'}},
  { path: '/learn/myHomeWork/homeWorkDetail', name: 'learn/myHomeWork/homeWorkDetail', component: _import('learn/myHomeWork/homeWorkDetail'),meta:{title:'我的作业'}},
  { path: '/myTeach', name: 'myTeach', component: _import('teach/myTeach'),meta:{title:'我的教学'}},
  { path: '/teach/teachingCourse', name: 'teach/teachingCourse', component: _import('teach/teachingCourse'),meta:{title:'在教课程'}},
  { path: '/teach/teachingClass', name: 'teach/teachingClass', component: _import('teach/teachingClass'),meta:{title:'在教班级'}},
  { path: '/teach/perusalList', name: 'teach/perusalList', component: _import('teach/perusalList'),meta:{title:'作业批阅'}},
  { path: '/teach/perusalList/workList', name: 'teach/perusalList/workList', component: _import('teach/perusalList/workList'),meta:{title:'作业批阅'}},
  { path: '/teach/perusalList/perusalDetail', name: 'teach/perusalList/perusalDetail', component: _import('teach/perusalList/perusalDetail'),meta:{title:'作业批阅'}},
  //ren 首页子功能 （扫码 二维码 挂失等）
  { path: '/packageHome/scan', name: 'packageHome/scan', component: _import('packageHome/scan'),meta:{title:'付款'}},
  { path: '/packageHome/qrcode', name: 'packageHome/qrcode', component: _import('packageHome/qrcode'),meta:{title:'付款码'}},
  { path: '/packageHome/scanSuccess', name: 'packageHome/scanSuccess', component: _import('packageHome/scanSuccess'),meta:{title:'结果'}},
  //loss 挂失
  { path: '/packageHome/loss', name: 'packageHome/loss', component: _import('packageHome/loss'),meta:{title:'选择卡片'}},
  { path: '/packageHome/recharge', name: 'packageHome/recharge', component: _import('packageHome/recharge'),meta:{title:'账户充值'}},
  { path: '/packageHome/checkResult', name: 'packageHome/checkResult', component: _import('packageHome/recharge/checkResult'),meta:{title:'结果查询'}},
  { path: '/packageHome/changeLimit', name: 'packageHome/changeLimit', component: _import('packageHome/changeLimit'),meta:{title:'消费限额修改'}},
  { path: '/packageHome/success', name: 'packageHome/success', component: _import('packageHome/success'),meta:{title:'结果'}},
  { path: '/packageHome/cancelLoss', name: 'packageHome/cancelLoss', component: _import('packageHome/cancelLoss'),meta:{title:'选择卡片'}},
  { path: '/packageHome/transferList', name: 'packageHome/transferList', component: _import('packageHome/transferList'),meta:{title:'交易明细'}},
  { path: '/packageHome/transferInfo', name: 'packageHome/transferInfo', component: _import('packageHome/transferInfo'),meta:{title:'交易明细'}},
  { path: '/packageHome/transfer', name: 'packageHome/transfer', component: _import('packageHome/transfer'),meta:{title:'账户转账'}},
  { path: '/packageHome/transferMoney', name: 'packageHome/transferMoney', component: _import('packageHome/transferMoney'),meta:{title:'账户转账'}},
  { path: '/packageHome/myCard', name: 'packageHome/myCard', component: _import('packageHome/myCard'),meta:{title:'我的卡包'}},
  { path: '/packageHome/cardList', name: 'packageHome/cardList', component: _import('packageHome/cardList'),meta:{title:'我的卡片'}},
  { path: '/packageHome/passCode', name: 'packageHome/passCode', component: _import('packageHome/passCode'),meta:{title:'通行码'}},
  

  //商城
  {path: '/packageMall', name: 'packageMall/home', component: _import('packageMall/home/index'),meta:{title:'商城'}},
  {path: '/packageMall/shopcar', name: 'packageMall/shopcar', component: _import('packageMall/shopcar/index'),meta:{title:'购物车'}},
  {path: '/packageMall/searchgoods', name: 'packageMall/searchgoods', component: _import('packageMall/searchgoods/index'),meta:{title:''}},//商品搜索
  {path: '/packageMall/merhome', name: 'packageMall/merhome', component: _import('packageMall/merhome/index'),meta:{title:''}},//职工餐厅
  {path: '/packageMall/goodsinfo', name: 'packageMall/goodsinfo', component: _import('packageMall/goods-info/index'),meta:{title:''}},//商品详情
  {path: '/packageMall/orderfill', name: 'packageMall/orderfill', component: _import('packageMall/order-fill/index'),meta:{title:''}},
  {path: '/packageMall/paysuccess', name: 'packageMall/paysuccess', component: _import('packageMall/pay-success/index'),meta:{title:'订单支付'}},
  {path: '/packageMall/orderlist', name: 'packageMall/orderlist', component: _import('packageMall/order-list/index'),meta:{title:'我的订单'}},
  {path: '/packageMall/orderdetail', name: 'packageMall/orderdetail', component: _import('packageMall/orderdetail/index'),meta:{title:''}},
  //退款
  {path: '/packageMall/refund', name: 'packageMall/refund', component: _import('packageMall/refund/index'),meta:{title:''}},
  {path: '/packageMall/addresslist', name: 'packageMall/addresslist', component: _import('packageMall/address/address-list'),meta:{title:'收货地址维护'}},
  {path: '/packageMall/addedit', name: 'packageMall/addedit', component: _import('packageMall/address/add-edit'),meta:{title:''}},//地址管理

]

const router = new VueRouter({
  routes,
  scrollBehavior(to, from, saveTop){
    if (saveTop) {
        return saveTop;
    } else {
        return {x: 0, y: 0}
    }
  }
})

export default router
