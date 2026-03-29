
<template>
  <!--pages/userActive/setPassword/setPassword.wxml-->
  <div class="wrap">
    <div class="title">请填写以下激活信息</div>
    <div class="step-line-wrap">
      <step-line :active="true" />
      <step-line :active="true" />
      <step-line :active="true" />
    </div>

    <div class="mar-bot mar-top">
      <van-field
        style="background:#f4f5f7;border-radius:4px;"
        placeholder-style="color:#c3c3c3"
        v-model="passwd"
        type="password"
        center
        clearable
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
        type="password"
        center
        clearable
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
      <van-radio-group v-model="radio">
        <van-radio name="1" checked-color="#8c10c1" icon-size="14px">
          <span style="font-size:12px; color:#939393;">我已阅读并同意</span>
        </van-radio>
      </van-radio-group>

      <div class="fonts-wrap">
        <span class="text-primary">《阳光金教育用户协议》 《阳光金教育隐私政策》</span>
      </div>
    </div> -->

    <div class="btn-wrap">
      <van-button block round type="primary" @click="active">激 活</van-button>
    </div>
    <tip-to-login />
  </div>
</template>

<script>
import {active} from '@/API/login'
import {Base64} from '@/utils/encode/base64'
import stepLine from "@/components/step-line";
import tipToLogin from "@/components/tip-to-login/index";
 import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
export default {
  data() {
    return {
      passwd: "",
      confirmPasswd: "",
      radio: true
    };
  },
  components: {
    "step-line": stepLine,
    "tip-to-login": tipToLogin
  },
  computed: {},
  mounted() {},
  methods: {
    active() {
      var passwd = this.passwd;
      var confirmPasswd = this.confirmPasswd;
      var radio = this.radio;
      var reg = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[~!@#$%^&*])[\da-zA-Z~!@#$%^&*]{8,16}$/
      if (!reg.test(passwd)) {
           this.$toast('密码需包含大写字母、小写字母、数字、特殊符号，8-16位');
        return;
      }
      if (!passwd || !confirmPasswd) {
           this.$toast('请填写完整内容');
        return;
      }
      if (passwd != confirmPasswd) {
           this.$toast('两次密码不一致');
        return;
      }
      if (!radio) {
           this.$toast('请先同意协议');
        return;
      }
      var { activeInfo } = this.$store.state.user;
      var phone = activeInfo.phone;
      var params = {
        customerId: activeInfo.customerId,
        password: Base64.encode(this.passwd),
        mobile: phone
      };
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
      });
      var rand = getUUID()
      var newParams = getEncryptData(params ,rand)
      active(newParams).then(data => {
          toast.clear();
        if (data && data.rsCode == "AAAAAAA") {
           this.$toast('激活成功');
          setTimeout(() => {
            this.goLogin();
          }, 1000);
        }else{
          this.$toast(data.rsMsg||'请求失败');
        }
      });
    },
    goLogin() {
      this.$router.replace({
          name:'login'
      })
    }
  }
};
</script>
<style scoped lang="less">
.wrap {
  padding: 0 15px;
  padding-top: 1px;
  box-sizing: border-box;
  background: #fff;
  min-height: 100%;
}
.title {
  color: #20242A;
  margin-top: 35px;
  font-size: 21px;
  font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
}
.step-line-wrap {
  height: 5px;
  margin: 15px 0 20px;
}
.mar-bot {
  margin-bottom: 20px;
}
.mar-top {
  margin-top: 50px;
}
.left-icon {
  margin-right: 30px;
}
.van-button__text{
  font-size: 18px;
}
.btn-wrap {
  margin-top: 150px;
}
.text-wrap {
  text-align: center;
  font-size: 14px;
  margin-top: 12px;
  color: #939393;
}
.fonts-wrap {
  font-size: 12px;
  padding-left: 18px;
}
</style>