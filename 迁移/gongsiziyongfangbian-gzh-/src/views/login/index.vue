<template>
    <div class="wrap">
      <div class="img-mar">
        <van-image width="45" height="35" fit="contain"  :src="require('@/assets/images/login-logo.png')" />
           
      </div>

      <div class="title">欢迎登录阳光金教育</div>

      <div class="mar-bot mar-top">
        <van-field
          style="background:#f4f5f7;border-radius:4px;"
          placeholder-style="color:#c3c3c3"
          v-model='username'
          clearable
          @input="getOrgList"
          placeholder="请输入用户名"
          :border="false"
          maxlength='11'
          type="digit"
          :error="!usernameIsPass"
        >
          <van-image
            slot="left-icon"
            class="left-icon"
            width="15"
            height="15"
            fit="contain"
            :src="require('@/assets/images/phone.png')"
          />
        </van-field>
      </div>
 
    <div v-if='orgList.length>1' class="mar-bot">
      <orgItem :orgId.sync='orgId' :orgList='orgList'/> 
    </div>

      <div class="mar-bot">
        <van-field
          style="background:#f4f5f7;border-radius:4px;"
          placeholder-style="color:#c3c3c3"
          v-model='passwd'
          type="password"
          clearable
          placeholder="请输入密码"
          maxlength='16'
          :border="false"
          :error="!passwdIsPass"
        >
          <van-image
            slot="left-icon"
            class="left-icon"
            width="15"
            height="15"
            fit="contain"
            :src="require('@/assets/images/pwd.png')"
          />
        </van-field>
      </div>

      <div class="tip-wrap">
        <div>
          <!-- <van-icon name="question-o" />还没有账号？ -->
          <!-- <span @click="register" class="text-info">立即注册</span> -->
        </div>

        <div class="passwd-wrap">
          <span @click="goForgetPasswd">忘记密码</span>
          <span class="line">|</span>
          <span @click="goActive">账号激活</span>
        </div>
      </div>

      <div class="btn-wrap">
        <van-button block round type="primary" @click="login">登录</van-button>
      </div>

      <div class="bnt-sen">
        <van-button
          style="box-shadow:none;"
          block
          round
          plain
          type="primary"
          @click="preview"
        >游客浏览</van-button>
      </div>
    </div>
</template>

<script>
import {
  login  ,queryOrgByMobile
} from '@/API/login'
import {Base64} from '@/utils/encode/base64'
import {getUUID,getEncryptData,getDecryptData ,sendMsgDateHand} from '@/utils/index'
import orgItem from './orgItem'
export default {
  name: "login",
  data(){
    return{
    noNeedLogin: true, //存在此值 则不需要 跳转登陆页
    username: '',
    passwd: '',
    hasClickBtn: false,

    rand:'',
    orgId:'',
    orgList:[],
    }
  },
  components: {orgItem},
  computed: {
    usernameIsPass(data) {
      var reg = /^1[3456789]\d{9}$/
      if (this.hasClickBtn) {
        return reg.test(this.username) 
      }
      return true
    },
    passwdIsPass(data) {
     return true
      var reg = /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,16}$/
      // if (this.hasClickBtn) {
      //   return reg.test(this.passwd) 
      // }
      // return true
    }
  },
  mounted(){
    
  },
  methods:{
     register(){
      // wx.navigateTo({
      //   url: '/pages/userRegister/userRegister',
      // })
        this.$router.push({
        name:'userRegister'
      })
      
    },

    //激活
    goActive(){
      this.$router.push({
        name:'userActive/userActive'
      })

    },
    goForgetPasswd(){
      this.$router.push({
        name:'forgetPasswd/index'
      })
    },
    //通过手机号 获取 机构列表
    getOrgList(){
       this.orgList = []
       this.orgId = ''
       var username = this.username
       if(username.length<11){
         return
       }
       var params = {
         mobile:username
       }
      queryOrgByMobile(params).then(data=>{
            if (data && data.rsCode == 'AAAAAAA') {
                this.orgList = data.data
                if(this.orgList.length==1){
                  var item = this.orgList[0]
                  this.orgId = item.orgId
                }
            }else{
              this.$toast(data.rsMsg||'请求失败');
            }
      })
    },
    login() {
        this.hasClickBtn= true
        if(!this.usernameIsPass){
          this.$toast('请填写正确手机号');
          return
        }
         if(!this.passwdIsPass){
          this.$toast('密码需为6-16字母数字组合');
          return
        }
          if(!this.orgId){
          this.$toast('请选择学校');
          return
        }
         this.loginSubmit()
    },
    loginSubmit() {
      var username = this.username
      var passwd = this.passwd
      var params = {
        mobile:this.username,
        pwd:Base64.encode(passwd) ,
        orgId:this.orgId
      }
      this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
        const toast = this.$toast.loading({
          duration: 0, // 持续展示 toast
          forbidClick: true,
          message: '加载中',
        });
     
      login(newParams).then(data=>{
        toast.clear();
        if (data && data.rsCode == 'AAAAAAA') {
          var res = getDecryptData(data.data,this.rand)
          if(!res){
             this.$toast('获取登录信息失败');
             return
          } 
          var token  = data.token||''

          var classList = res.classList||[] //班级列表
          var classItem = classList[0]||{}
          var classId = classItem.classId||''
          var className = classItem.className || ''

          var {userInfo} =this.$store.state.user
          var type = res.dataSourcesType || '' // 用户类型
          userInfo.studentId = res.studentId||''
          userInfo.schoolId = res.orgId||''
          userInfo.schoolName = res.nodeName||''
          userInfo.telphone =  res.bindMobile||''
          userInfo.customerNo =  res.customerCode||''
          userInfo.customerId =  res.customerId||''         
          userInfo.departmentNo =  res.departmentNo||''
           userInfo.name = res.studentName || ''
          userInfo.type = type
          userInfo.classId = classId
          userInfo.className = className
          userInfo.masterFlag = res.masterFlag ||'' //多账户
          userInfo.familyId = res.familyId || ''
          this.$store.commit('user/updateUserInfo',userInfo)
          this.$store.commit('user/updateToken',token||'')
          this.$store.commit('user/updateClassList',classList)
          sendMsgDateHand() //记录一次登录的信息
          this.redirectPath()
        }else{
           this.$toast(data.rsMsg||'请求失败');
        } 
      })
      
    },
     //重定向页面
    redirectPath() {
      var isUseCard =this.$store.getters['user/isUseCard']
    // 11(开卡创建的用户,无家校沟通 ),14 15(04学校老师), 12 13(12培训学生), 11  14 15 需要使用一卡通功能
      if (isUseCard) {
        this.$router.replace({
          name:'home/home',
        })
      } else {
        this.$router.replace({
          name:'found/found',
        })
      }
    },
    preview(){
         this.$router.replace({
            name:'found/found'
          })
    },
  },
};
</script>
<style scoped lang="less">
/* pages/login/login/index.wxss */

.wrap{
  min-height: 100%;
  background: #fff;
  box-sizing: border-box;
  padding: 0 15px;
  padding-top: 1px;

}
.img-mar{
  margin-bottom: 30px;
  margin-top: 25px;
}
.title{
  color: #20242A;
  margin-top: 35px;
  font-size:24px;
font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
}


.left-icon{
  width:15px;
  height: 15px;
  margin-right: 30px;
  position: relative;
  top: 4px;
}

.mar-bot{
  margin-bottom: 20px;
}
.mar-top{
  margin-top: 36px;
}

.tip-wrap{
  font-size: 12px;
  color: #b8b8b8;
  display: flex;
  justify-content: space-between;
}
.passwd-wrap{
  color:#20242A;
  text-align: right;
}
.line{
  margin: 0 10px;
  color: #a1a1a1;
}
.van-button__text{
  font-size: 18px;
}
.btn-wrap{
  margin-top: 110px;
}
.bnt-sen{
  margin-top: 25px;
}
</style>