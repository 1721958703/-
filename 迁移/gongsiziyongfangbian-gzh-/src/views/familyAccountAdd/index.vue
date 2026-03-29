<template>
  <div class="wrap">
    <van-field
      data-type="name"
      clearable
      v-model.trim="name"
      label="持卡人姓名"
      placeholder="请输入姓名"
      placeholder-style="color:#B5B5B5;"
      maxlength="30"
    />

    <van-field
      data-type="idCard"
      clearable
      v-model.trim="idCard"
      label="证件号码"
      placeholder="请输入证件号码"
      placeholder-style="color:#B5B5B5;"
      maxlength="18"
    />

    <van-field
      data-type="passwd"
      clearable
      v-model.trim="passwd"
      type="password"
      label="消费密码"
      placeholder="请输入消费密码"
      placeholder-style="color:#B5B5B5;"
      maxlength="6"
    />

    <div v-if='isMaster' class="btn-wrap">
      <van-button type="primary" block round @click="sub">确定</van-button>
    </div>
  </div>
</template>

<script>
import { addFamily } from "@/API/familyAccount";
import { getUUID, getEncryptData, getSimpDecryptData } from "@/utils/index";
import {Base64} from '@/utils/encode/base64'

export default {
  data() {
    return {
      allowInit:'0',
      name: "",
      idCard: "",
      passwd: ""
    };
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    },
     isMaster() {
      return this.userInfo.masterFlag == "0";
    }
  },
  mounted() {},
  methods: {
    //提交
    sub() {
      var name = this.name;
      var idCard = this.idCard;
      var passwd = this.passwd;
      // var idCardReg = /(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
      var numReg = /^\d{6}$/;
      if (!name) {
        this.$toast("请填写姓名");
        return;
      }
      if (name.length > 30) {
        this.$toast("请填写30位字符以内的姓名");
        return;
      }
      if(!idCard){
        this.$toast("请填写证件号码");
        return;
      }
      // if (!idCardReg.test(idCard)) {
      //   this.$toast("请填写正确身份证号");
      //   return;
      // }
      if (!numReg.test(passwd)) {
        this.$toast("请填写六位数字的消费密码");
        return;
      }
      //提交数据
      this.subData();
    },
    async subData() {
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: "加载中"
      });
      var params = {
        familyId: this.userInfo.familyId,
        orgId: this.userInfo.schoolId,
        mobile: this.userInfo.telphone,
        certNo: this.idCard,
        custName: this.name,
        consumePwd: Base64.encode(this.passwd),
        allowInit: this.allowInit
      };
      var rand = getUUID()
      var newParams = getEncryptData(params, rand)
      var data = await addFamily(newParams);
      if (data && data.rsCode == "AAAAAAA") {
        this.$toast("添加成功");
        setTimeout(() => {
          this.$router.go(-1);
        }, 500);
      } else {
        this.$toast(data.rsMsg || "请求失败");
      }
    }
  }
};
</script>

<style scoped>
.wrap {
  box-sizing: border-box;
  min-height: 100%;
  background: #fff;
}
.btn-wrap {
  margin-top: 70px;
  box-sizing: border-box;
  padding: 0 15px;
}
</style>