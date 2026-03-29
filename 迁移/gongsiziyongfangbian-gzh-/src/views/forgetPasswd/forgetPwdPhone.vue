

<template>
    <!--pages/userActive/setPassword/setPassword.wxml-->
<div class='wrap'>
<div class="title">
		请填写以下信息重置密码
	</div>
	<div class="step-line-wrap">
		<step-line active />
		<step-line  active />
		<step-line />
	</div>

<div class="mar-bot mar-top">
  <van-field
	 style='background:#f4f5f7;border-radius:4px;'
		placeholder-style='color:#c3c3c3'
    v-model='phone'
		:error='!phonePass'
    center
    clearable
    readonly
    maxlength='11'
    type="digit"
    placeholder="请输入手机号码"
    :border="false"
  >
     <van-image
	    slot='left-icon'
	    class='left-icon'
			width='15'
		  height='15'
			fit="contain"
			:src="require('@/assets/images/phone.png')"
		/>
  </van-field>
</div>


<div class="mar-bot check-img-wrap">
  <van-field
	  style='background:#f4f5f7;border-radius:4px;flex:1'
		placeholder-style='color:#c3c3c3'
    v-model='checkMsg'
		:error='!checkMsgPass'
    center
    clearable
    maxlength='6'
    placeholder="请输入验证码"
    :border="false"
  >
	    <van-image
	    slot='left-icon'
	    class='left-icon'
			width='15'
		  height='15'
			fit="contain"
			:src="require('@/assets/images/checkcode.png')"
		/>
  </van-field>
	<div class='check-img'>
	<!-- {{picCodeImg}} -->
		<van-image
			width='85'
			@click='getGenPicCode'
		  height='44'
			fit="fill"
			:src="picCodeImg"
		/>
	</div>
</div>


<div class="mar-bot">
  <van-field
	  style='background:#f4f5f7;border-radius:4px;'
		placeholder-style='color:#c3c3c3'
    v-model='phoneMsg'
		:error='!phoneMsgPass'
    center
    clearable
     maxlength="6"
    type="digit"
    placeholder="请输入短信验证码"
    :border="false"
  >
    <van-image
	    slot='left-icon'
	     class='left-icon'
			width='15'
      @click="getGenPicCode"
			fit="contain"
		  height='15'
			:src="require('@/assets/images/msg.png')"
		/>
	 <div slot='right-icon' @click="getPhoneMsg" class="text text-info">{{msgText}}</div>
  </van-field>
</div>

<div class="btn-wrap">
	<van-button  round block type="primary"  @click="toSetPassword">下一步</van-button>

</div>

</div>


</template>

<script>
import {Base64} from '@/utils/encode/base64'
import {getPhoneCode ,checkPhoneMsg ,genPicCode} from '@/API/login'
import stepLine from "@/components/step-line";
import tipToLogin from "@/components/tip-to-login/index";
import {getUUID ,fileOrBlobToDataURL} from '@/utils/index'
export default {
  data(){
    return{
    phone:'',
    checkMsg:'',
    phoneMsg:'',
    smsType:'1',//示例为0激活 1忘记密码 2注册
    type:'1', //激活type 注册激活传0  忘记密码传1
    checkMsgHasVal:false,
    phoneMsgHasVal:false,

    picCodeImg:'',//验证码图片

    hasGetMsg:false, //已经获取验证码
    timer:'',
    initSecond:60,
    initMsgText:'获取验证码',
    second: 60,
    msgText:'获取验证码',//获取验证码 || 60s

    uuid:'',
    }
  },
  components: {
           "step-line": stepLine,
    "tip-to-login": tipToLogin
  },
  computed: {
    phonePass(data){
    var phone = this.phone
     if(phone===''){
        return true
      }
    if (!(/^1[3456789]\d{9}$/.test(phone))) {
      return false
    }
    return true
  },
  checkMsgPass(data){
    if(!this.checkMsgHasVal){
      return true
    }
    return  this.checkMsg!='' 
  },
  phoneMsgPass(data){
    if(!this.phoneMsgHasVal){
      return true
    }
    return this.phoneMsg!='' 
  },
  btnEnbled(data){
    return this.phone!='' && this.checkMsg!='' && this.phoneMsg!='' && this.phonePass 
    && this.checkMsgPass && this.phoneMsgPass
  },
 //是否能点击获取验证吗
  getPhoneMsgBtnEnable(data){
    return this.phone!='' && this.checkMsg!='' && this.phonePass && !this.hasGetMsg
  }
  },
  mounted(){
    this.getActivePhone()
    this.getGenPicCode()
  },
  methods:{
     //获取手机号
    getActivePhone(){
      var {activeInfo} = this.$store.state.user
      var phone = activeInfo.phone
      this.phone = phone
    },
    //获取图片验证码
     getGenPicCode(){
       this.checkMsg = ''
      this.uuid = getUUID()
       var params ={
           rand: this.uuid
       }
       
      genPicCode(params).then(data=>{
             //this.picCodeImg = data.data
          fileOrBlobToDataURL(data,(url)=>{
            this.picCodeImg = url
         })
      })
    },
    //获取短信验证码
    getPhoneMsg(){
      if(this.hasGetMsg){
        return
      }
      if(!this.getPhoneMsgBtnEnable){
         this.$toast('请先填写正确信息');
        return 
      }
      var params = {
        mobile:this.phone,
        picCode:this.checkMsg, //验证码
        smsType:this.smsType,
        rand: this.uuid,
        customerId:this.$store.state.user.userInfo.customerId
      }
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
        });
      getPhoneCode(params).then(data=>{
          toast.clear();
        if(data&&data.rsCode=='AAAAAAA'){
            //设定倒计时
             this.$toast('已发送');
            this.setInterValTime()
        }else{
          this.$toast(data.rsMsg||'请求失败');
          this.getGenPicCode()
        }
      })
    },
    setInterValTime(){
      if(this.timer){
        clearInterval(this.timer)
      }
      var timer = setInterval(()=>{
        var time = this.second
        time -- 
        if(time<=0){
          clearInterval(this.timer)
          this.second = this.initSecond
          this.msgText = this.initMsgText
          this.hasGetMsg = false
          this.timer = ''

        }else{
          this.second = time
           this.msgText = "重新获取 " + time
        }  
      },1000)
      this.hasGetMsg = true
      this.timer = timer
    },
    //下一步
    toSetPassword(){
         if(!this.phonePass){
             this.$toast('请填写正确手机号');
          return 
      }
      if(!this.btnEnbled){
           this.$toast('请填写完整信息');
        return 
      }
         //此处应该是要走接口 判断验证码及 短信验证码正确性
         var params = {
          appMobileNum:this.phone,
          verificationCode:this.phoneMsg,
          type:this.type,
          orgId:this.$store.state.user.activeInfo.orgId,
        }
        const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
        checkPhoneMsg(params).then(data=>{
          toast.clear();
          if(data && data.rsCode == "AAAAAAA"){
            var activeInfo = this.$store.state.user.activeInfo
            activeInfo.phone = this.phone
            activeInfo.checkMsg = this.checkMsg
            activeInfo.phoneMsg = this.phoneMsg
            this.$store.commit('user/updateActiveInfo',activeInfo)
            this.$router.replace({
              name:'forgetPasswd/forgetPwdResetPwd'
            })
          }else{
            this.$toast(data.rsMsg||'请求失败');
          }
        })

    },
  },
};
</script>
<style scoped lang="less">
/* pages/userActive/setPassword/setPassword.wxss */
.wrap{
  padding: 0 16px;
  background: #fff;
  min-height: 100%;
  padding-top: 1px;
  box-sizing: border-box;
}
.title{
   color: #20242A;
  margin-top: 35px;
  font-size: 21px;
  font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
}
.left-icon{
  margin-right: 30px;
}
.van-button__text{
  font-size: 18px;
}
.step-line-wrap{
  height: 5px;
  margin:15px 0 20px;
}
.mar-bot{
  margin-bottom: 20px;
}
.mar-top{
  margin-top: 50px;
}
.check-img{
  width: 80px;
  height: 28px;
}

.text{
  color:#FF9F00;
  font-size: 14px;
}
.text:active{
  opacity: 0.8;
}
.codeDisabled{
  color:#cacaca;
}

.btn-wrap{
  margin-top: 15  0px;
}
.text-wrap{
  text-align: center;
  font-size: 14px;
  margin-top: 12px;
  color: #939393;
}
.check-img-wrap{
  display: flex;
}
.check-img{
  width: 95px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-around;
}
</style>