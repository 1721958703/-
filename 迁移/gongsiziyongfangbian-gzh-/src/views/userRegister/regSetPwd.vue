

<template>
  <!--pages/userActive/setPassword/setPassword.wxml-->
  <div class="wrap">
    <div class="title">请填写以下注册信息</div>
    <div class="step-line-wrap">
      <step-line active />
      <step-line active/>
    </div>

    <div class="mar-bot mar-top">
      <van-field
        style="background:#f4f5f7;border-radius:4px;"
        placeholder-style="color:#c3c3c3"
        v-model="passwd"
        clearable
        type='password'
        maxlength='16'
        placeholder="请输入登录密码"
        :border="false"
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

    <div class="mar-bot">
      <van-field
        style="background:#f4f5f7;border-radius:4px;"
        placeholder-style="color:#c3c3c3"
        v-model="confirmPasswd"
        clearable
        type='password'
        maxlength='16'
        placeholder="请再次输入登录密码"
        :border="false"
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

    <!-- <div>
      <van-radio-group v-model="radio" >
        <van-radio name="1" checked-color="#8c10c1" icon-size="14px">
          <span style="font-size:12px; color:#939393;">我已阅读并同意</span>
        </van-radio>
      </van-radio-group>

      <div class="fonts-wrap">
        <span class="text-primary">《阳光金教育用户协议》 《阳光金教育隐私政策》</span>
      </div>
    </div> -->

    <div class="btn-wrap">
      <van-button block round type="primary" @click="active">注 册</van-button>
    </div>

    <div class="text-wrap">
      <tip-to-login />
    </div>
  </div>
</template>

<script>
import stepLine from '@/components/step-line'
import tipToLogin from '@/components/tip-to-login/index'
import {register } from '@/API/login'
 import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
export default {
  data() {
    return {
       passwd:'',
        confirmPasswd:'',
        type: null,
        radio: true,
    };
  },
  components: {
       'step-line':stepLine,
      'tip-to-login':tipToLogin
  },
  computed: {},
  mounted() {

  },
  methods: {
      active(){
    var passwd = this.passwd
    var confirmPasswd = this.confirmPasswd
    var radio = this.radio
    var reg = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[~!@#$%^&*])[\da-zA-Z~!@#$%^&*]{8,16}$/
    if(!reg.test(passwd)){
       this.$toast('密码需包含大写字母、小写字母、数字、特殊符号，8-16位');
      return
    }
    if(!passwd || !confirmPasswd){
       this.$toast('请填写完整内容');
      return
    }

    if(passwd != confirmPasswd){
       this.$toast('两次密码不一致');
      return 
    }
    if(!radio){
       this.$toast('请先同意协议');
      return
    }
    var {registerInfo} = this.$store.state.user
    var orgId = registerInfo.orgId
    var name = registerInfo.name
    var phone = registerInfo.phone
    var checkMsg = registerInfo.checkMsg//验证码
    var phoneMsg = registerInfo.phoneMsg  //短信验证码
    var password = this.passwd//登陆密码
    var params = {
        orgId:orgId + '',
        password:password,
        mobile:phone,
        userName:name,
    }
      var rand = getUUID()
      var newParams = getEncryptData(params ,rand)
    const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
        });
    register(newParams).then(res=>{
      toast.clear();
      if(res&&res.rsCode=='AAAAAAA'){
         this.$toast('注册成功');
        setTimeout(()=>{
          this.goLogin()
        },600)
      }else{
        this.$toast(res.rsMsg||'请求失败');
      }
    })
  },
  goLogin(){
    this.$router.push({
        name:'login'
    })
  },
  }
};
</script>
<style scoped lang="less">
.wrap{
  padding:  0 15px;
  background: #fff;
    padding-top: 1px;
    box-sizing: border-box;
    min-height: 100%;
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
.mar-top{
  margin-top: 38px;
}
.btn-wrap{
  margin-top: 166px;
}

.fonts-wrap{
  font-size: 12px;
  padding-left: 18px;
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
</style>