
<template>
  <!--pages/userActive/setPassword/setPassword.wxml-->
  <div class="wrap">
    <div class="title">请填写以下注册信息</div>
    <div class="step-line-wrap">
      <step-line active />
      <step-line />
    </div>
    <div class="mar-bot mar-top org-wrap">
      <orgItem :orgId.sync='orgId'/>
    </div>

    <div class="mar-bot ">
      <van-field
        style="background:#f4f5f7;border-radius:4px;"
        placeholder-style="color:#c3c3c3"
        v-model="name"
        clearable
        placeholder="请输入姓名"
        @focus='nameFocus'
        :border="false"
        maxlength='64'
        :error="!namePass"
      >
        <van-image
          slot="left-icon"
          class="left-icon"
          width="15"
          height="15"
          fit="contain"
          :src="require('@/assets/images/name.png')"
        />
      </van-field>
    </div>

    <div class="mar-bot">
      <van-field
        style="background:#f4f5f7;border-radius:4px;"
        placeholder-style="color:#c3c3c3"
        v-model="phone"
        clearable
        maxlength='11'
        type="digit"
        placeholder="请输入手机号码"
        :border="false"
        :error="!phonePass"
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

    <div class="mar-bot check-img-wrap">
      <van-field
        style="background:#f4f5f7;border-radius:4px;flex:1;"
        placeholder-style="color:#c3c3c3"
        v-model="checkMsg"
        :error="!checkMsgPass"
        center
        clearable
        maxlength='6'
        placeholder="请输入验证码"
        :border="false"
      >
        <van-image
          slot="left-icon"
          class="left-icon"
          width="15"
          height="15"
          fit="contain"
          :src="require('@/assets/images/checkcode.png')"
        />
      </van-field>
      <div class="check-img">
        <van-image
			width='85'
		  height='44'
          @click='getGenPicCode'
			fit="fill"
		   :src="picCodeImg"
        />
      </div>
    </div>

    <div class="mar-bot">
      <van-field
        style="background:#f4f5f7;border-radius:4px;"
        placeholder-style="color:#c3c3c3"
        v-model="phoneMsg"
        :error="!phoneMsgPass"
        center
        clearable
        maxlength='6'
        type="digit"
        placeholder="请输入短信验证码"
        :border="false"
      >
        <van-image
          slot="left-icon"
          class="left-icon"
          width="15"
          fit="contain"
          height="15"
          :src="require('@/assets/images/msg.png')"
        />
        <div slot="right-icon" @click="getPhoneMsg" class="text text-info">{{msgText}}</div>
      </van-field>
    </div>

    <div class="btn-wrap">
      <van-button round block type="primary" @click="toSetPassword">下一步</van-button>


      <div class="text-wrap">
          <tip-to-login />

      </div>
    </div>
  </div>
</template>

<script>

// import { getPhoneCode4Register ,checkVerificatonCode ,genPicCode} from '@/API/login'
import stepLine from '@/components/step-line'
import tipToLogin from '@/components/tip-to-login/index'
import orgItem from './orgItem'
import { Dialog } from 'vant';
import {getPhoneCode ,checkPhoneMsg ,genPicCode } from '@/API/login'
import {getUUID ,fileOrBlobToDataURL} from '@/utils/index'
export default {
  data() {
    return {
      orgId:'', //学校id
      name:'',
      phone:'',
      checkMsg:'',
      phoneMsg:'',
      smsType:'2',//示例为0激活 1忘记密码 2注册
      type:'0',//0激活  1 忘记密码
      picCodeImg:'',

      nameHasVal:false,
      phoneHasVal:false,
      checkMsgHasVal:false,
      phoneMsgHasVal:false,

      hasGetMsg:false, //已经获取验证码
      timer:'',
      initSecond:60,
      initMsgText:'获取验证码',
      second: 60,
      msgText:'获取验证码',//获取验证码 || 60s
      nameFocus1:true
    };
  },
  components: {
        'step-line':stepLine,
      'tip-to-login':tipToLogin,
      orgItem
  },
  computed: {
   
  phonePass(data){
     if(this.phone===''){
        return true
      }
    var phone = this.phone
    if (!(/^1[3456789]\d{9}$/.test(phone))) {
      return false
    }
    return true
  },
  namePass(data){
    if(!this.nameHasVal){
      return true
    }
    return  this.name!='' 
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
    return this.name!='' && this.phone!='' && this.checkMsg!='' && this.phoneMsg!='' && this.phonePass 
    && this.checkMsgPass && this.phoneMsgPass
  },
 //是否能点击获取验证吗
  getPhoneMsgBtnEnable(data){
    console.log(this.phonePass )
    return this.phone!='' && this.checkMsg!='' && this.phonePass 
  }
  },
  mounted() {
            this.getGenPicCode()
  },
  methods: {
    nameFocus(){
      if(this.nameFocus1){
        Dialog.alert({
           title:'温馨提示',
          message: '因姓名和缴费信息相关，请输入真实姓名，如输入错误，请联系学校系统管理员修改。',
          confirmButtonColor:'#B52AF1'
        }).then(() => {
          // on close
          this.nameFocus1=false
        });
      }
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
      if(!this.getPhoneMsgBtnEnable){
           this.$toast('请填写完整信息')
        return
      }
      
      if(this.hasGetMsg){
        //倒计时中
         return
      }
        var params = {
        mobile:this.phone,
        picCode:this.checkMsg, //验证码
        smsType:this.smsType,
        rand: this.uuid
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
          this.hasGetMsg =false
          this.timer = ''

        }else{
          this.second = time
           this.msgText="重新获取 " + time
        }  
      },1000)
      this.hasGetMsg = true
      this.timer = timer
    },
    //下一步
    toSetPassword(){
      if(!this.orgId){
        this.$toast('请输入正确学校名称')
        return
      }
      if(!this.btnEnbled){
        this.$toast('请输入正确信息')
        return
      }
       
         //此处应该是要走接口 判断验证码及 短信验证码正确性
       var params = {
           appMobileNum:this.phone,
          verificationCode:this.phoneMsg,
          type:this.type,
          orgId:this.orgId
        }
        
        const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
        checkPhoneMsg(params).then(res=>{
           toast.clear();
          if(res && res.rsCode == "AAAAAAA"){
            var {registerInfo} = this.$store.state.user 
            registerInfo.name = this.name
            registerInfo.phone = this.phone
            registerInfo.checkMsg = this.checkMsg
            registerInfo.phoneMsg = this.phoneMsg
            registerInfo.orgId = this.orgId
            this.$store.commit('user/updateRegisterInfo',registerInfo)
            this.$router.push({
                name:'userRegister/regSetPwd'
            })
          }else{
              this.$toast(res.rsMsg||'请求失败');
               this.getGenPicCode()
          }
        })

    },
    goLogin(){
        this.router.push({
            name:'login'
        })
    },
  }
};
</script>
<style scoped lang="less">

.wrap{
  padding:  0 15px;
  padding-top: 1px;
  box-sizing: border-box;
  min-height: 100%;
  background: #fff;
}
.title{
   color: #20242A;
  margin-top: 35px;
  font-size: 21px;
  font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
}
.van-button__text{
  font-size: 18px;
}
.step-line-wrap{
  height: 5px;
  margin:15px 0 20px;
}
.mar-bot{
  margin-bottom: 15px;
}

.check-img{
  width: 80px;
  height: 28px;
}

.text-yellow{
  color:#FF9F00;
}
.text-yellow:active{
  opacity: 0.8;
}
.codeDisabled{
  color:#cacaca;
}

.btn-wrap{
  margin-top: 50px;
}
.text-wrap{
  text-align: center;
  font-size: 14px;
  margin-top: 12px;
  color: #939393;
}



.left-icon{
  width:15px;
  height: 15px;
  margin-right: 30px;

}

.mar-bot{
  margin-bottom: 20px;
}
.mar-top{
  margin-top: 38px;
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
.text{
  color:#FF9F00;
  font-size: 14px;
}
.text:active{
  opacity: 0.8;
}
</style>