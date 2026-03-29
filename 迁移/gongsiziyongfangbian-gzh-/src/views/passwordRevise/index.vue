
<template>
  <!--pages/userActive/setPassword/setPassword.wxml-->
  <div class="wrapBox">
    <div class="title wrap marn-bot">
		登录密码修改
	</div>
    <div>
        <van-field clearable v-model="oldPassword" type="password" label="旧密码" placeholder="请输入旧密码" placeholder-style="color:#B5B5B5;" label-width="110" maxlength="16" />
        <van-field clearable v-model="newPassword" type="password" label="新密码" placeholder="请输入新密码" placeholder-style="color:#B5B5B5;" label-width="110" maxlength="16" />
        <van-field clearable v-model="requirePassword" type="password" label="确认新密码" placeholder="确认新密码" :error='requirePasswordError' placeholder-style="color:#B5B5B5;" label-width="110" maxlength="16"/>
    </div>
    <div class="wrap btn-wrap">
        <van-button  block round type="primary" @click="changePassword">确认修改</van-button>
    </div>
  </div>
</template>

<script>
import {Base64} from '@/utils/encode/base64'
import {
  updateLoginPwd
} from '@/API/mySetting'
 import {getUUID,getEncryptData,getDecryptData,clearLoginInfo ,getSimpDecryptData} from '@/utils/index'
 import {getKeyCode} from '@/API/common'
export default {
  data() {
    return {
     oldPassword:'',
    newPassword:'',
    requirePassword:'',
    rand:'',
    };
  },
  components: {
   
  },
  computed: {
       requirePasswordError(data){
        return this.requirePassword != this.newPassword 
    }
  },
  mounted() {
    this.getKeyCodeHand()
  },
  methods: {
      //获取随机数
    getKeyCodeHand(){
      getKeyCode().then(res=>{
        if(res&&res.rsCode=='AAAAAAA'){
          this.rand = getSimpDecryptData(res.data,'String')
        }
      })
    },
    changePassword() {
      var oldPassword = this.oldPassword
      var newPassword = this.newPassword
      var requirePassword = this.requirePassword
      var requirePasswordError = this.requirePasswordError
     var reg = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[~!@#$%^&*])[\da-zA-Z~!@#$%^&*]{8,16}$/
     if (!oldPassword || !newPassword ||!requirePassword) {
         this.$toast('请填写完整信息');
        return
      }
     if(!reg.test(newPassword)){
         this.$toast('新密码需包含大写字母、小写字母、数字、特殊符号，8-16位');
        return
     }
       if( oldPassword== newPassword){
         this.$toast('旧密码与新密码不能相同');
        return
      }
     if(requirePasswordError){
        this.$toast('新密码与确认新密码不一致');
        return 
     }
     this.submitPassword()
    },
    async submitPassword(){
      var params = {
        mobile:this.$store.state.user.userInfo.telphone,
        oldPwd:Base64.encode(this.oldPassword),
        newPwd:Base64.encode(this.newPassword),
        orgId:this.$store.state.user.userInfo.schoolId,
        customerId:this.$store.state.user.userInfo.customerId
      }
      var rand = this.rand
      var newParams = getEncryptData(params,rand)
       const res = await updateLoginPwd(newParams)
       if(res && res.rsCode=='AAAAAAA'){
         clearLoginInfo()
           this.$router.replace({
            name:'success',
            query:{
                message: '密码修改成功',
                backWord:'返回重新登录',
                path:'login'
            }
        })
        
       }else{
         this.$toast(res.rsMsg||'请求失败');
         this.getKeyCodeHand()
       }
    }
  }
};
</script>
<style scoped lang="less">
.wrapBox{
  background-color: #fff;
  height: 100%;
  padding-top:30px;
}
.wrap{
  padding: 0 16px;
}
.btn-wrap{
  margin-top: 130px;
}
.van-button__text{
  font-size: 18px;
}
.title{
  color: #20242A;
  font-size:20px;
font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
}
/deep/.van-field__label{
  font-size:16px;
font-family:PingFangSC-Regular,PingFang SC;
color: #20242A;
}
/deep/.van-field__control{
font-size: 15px;
}
.marn-bot{
  margin-bottom: 35px;
}

</style>