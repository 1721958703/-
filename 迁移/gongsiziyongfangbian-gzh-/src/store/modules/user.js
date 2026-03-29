export default {
  namespaced: true,
  state: {
    publicKey:'MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCpdSRakLrsGcVXyD8m48jVxkiKRVR0A5eKargtfDS2BsUie6Cy8AZzf3Hr0a3AUlBvV5ajygztR/Y1+0da9mlk6Dp1TeQgEZiwgFTgmP6Na72VuQByTn879n7go5v9LNmHOH0GVkbJHN+Dzq2jlvDLHjSmFEzT9fP21SD5HBOPzQIDAQAB',
    simpDecryptKey:'1q2u3i4n5c6y7*89',
    openId: '',
    //登陆后获取用户的基本信息
    token:'', //用户token
    courseActive:'',//课程详情课时选中id
    isUseCardList:['11','14','15'],// 使用一卡通功能的userInfo.type
    userInfo: {
      headerImg:'/images/mybg.png',
      nickName: '',
      name: '',
      telphone: '',        // 登陆拿到
      status: '',
      schoolName:'',//学校 机构名称    //登陆拿到
      schoolId:'',   //学校id          //登陆拿到
      studentId:'' , //学生id           //登陆拿到
      customerNo:'',  //客户号       //登陆拿到
      customerId:'',//客户id //登陆拿到
      platform:'',//ios  android pc
      latitude:'',//纬度 
      longitude:'',//经度
      firstFlag:false,//第一次获取经纬度标记
      departmentNo:'',
      // 11(开卡创建的用户,无家校沟通),14 15(14学校学生,15老师), 12 13(12培训学生,13老师), 11 14 15 需要使用一卡通功能
      type:'', 
      classId:'', //当前用户所属的班级， 可在我的里面切换
      className:'',//班级名称,

      masterFlag:'', // '0' 是户主  '1'不是； 0才可以添加新的子用户（同一手机号多用户）
      familyId:'', //家庭账户id
    },
    classList:[], //当前用户所属的班级列表

    // 商城开始

    cardNum: 0,//? 购物车数量
    carHasData:false, //是否新加购物车
    useAdd:false, //是否新选择地址

    customerId: '', //客户id 4028
    "customerName": "",  // 客户姓名xxx
    "customerCode": "",  // 客户代码 110103198211100623
    'mobile':'', //手机号
     orgId: '',   //3
    "nickName": '',  // 客户昵称
    addInfo: {
      addressId: '',
      revName: '',
      recTel: '',
      recAddress: '',
      defaultFlag: '1', // 0 默认
    },
    // 商城结束







    //账户激活 / 重置密码 时 临时保存的数据
    activeInfo: {
      schoolName: null, //学校名称
      name: null,   
      idCard: null, //身份证
      buyPassword: null, //消费密码
      phone: null,
      checkMsg: null, //验证码
      phoneMsg: null,  //短信验证码
      password: null, //密码
      customerId:'',//第一步验证成功则返回 用户id
      orgId:'',
      departmentNo:''
    },
    //注册 临时保存的信息
    registerInfo: {
      orgId:'',
      name: null,
      phone: null,
      checkMsg: null, //验证码
      phoneMsg: null,  //短信验证码
      password: null,
    },
  },
  mutations: {
    updateOPENID (state, val) {
      state.openId = val
    },
    updateUserInfo (state, val) {
      state.userInfo = val
    },
    updateActiveInfo (state, val) {
      state.activeInfo = val
    },
    updateRegisterInfo (state, val) {
      state.registerInfo = val
    },
    updateToken (state, val) {
      state.token = val
    },
    updateCurseActive (state, val) {
      state.courseActive = val
    },
    //班级列表
    updateClassList(state, val) {
      state.classList = val
    },


    // 商城开始
    updateuseAdd(state, val) {
      state.useAdd = val
    },
    updatecarHasData(state, val) {
      state.carHasData = val
    },
    updatecustomerId(state, id) {
      state.customerId = id
    },
    updatecustomerName(state, name) {
      state.customerName = name
    },
    updatecustomerCode(state, val) {
      state.customerCode = val
    },
    updatemobile(state, val) {
      state.mobile = val
    },
    updateorgId(state, val) {
      state.orgId = val
    },
    updatenickName(state, val) {
      state.nickName = val
    },
    updateAddInfo(state, val) {
      state.addInfo = val
    },
    // 商城结束
  },
  getters:{
    //是否需要一卡通功能  如首页
    isUseCard:state=>{
      var userType = state.userInfo.type
      var isUseCardList = state.isUseCardList
      return isUseCardList.indexOf(userType) > -1
    }
  },
}
