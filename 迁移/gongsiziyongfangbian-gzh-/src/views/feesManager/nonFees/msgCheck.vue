
<template>
  <div class="wrap-big">
    <div class="line"></div>
    <van-field v-model.trim="feeCode" center clearable label="缴款码" placeholder="请输入缴款码"></van-field>

    <div class="wrap">
      <div class="left">
        <van-field
          v-model="msgCode"
          :border="false"
          center
          clearable
          maxlength='6'
          label="验证码"
          placeholder="请输入验证码"
        ></van-field>
      </div>

      <div class="right">
        <van-image
          slot="button"
          @click="getGenPicCode"
          width="90px"
          height="30px"
          fit="fill"
          :src="imgCode"
        />
      </div>
    </div>

    <div class="btn-wrap">
      <van-button round block @click="getinfo" type="primary">缴 费</van-button>
    </div>
  </div>
</template>

<script>
import { getAppNonTaxPayUrl, genPicCodeFee } from "@/API/fee";
import { getUUID, fileOrBlobToDataURL } from "@/utils/index";
export default {
  data() {
    return {
      feeCode: "", //缴费款码
      msgCode: "",

      imgCode: "" //验证码图片
    };
  },
  components: {},
  computed: {},
  mounted() {
    this.getGenPicCode();
  },
  methods: {
    //获取图片验证码
    getGenPicCode() {
      this.msgCode = "";
      this.imgCode = ''
      this.uuid = getUUID();
      var params = {
        rand: this.uuid,
        customerId:this.$store.state.user.userInfo.customerId
      };
      genPicCodeFee(params).then(data => {
        //this.picCodeImg = data.data
        fileOrBlobToDataURL(data, url => {
          this.imgCode = url;
        });
      });
    },
    getinfo() {
      var studentId = this.$store.state.user.userInfo.studentId;
      var schoolId = this.$store.state.user.userInfo.schoolId;
      var feeCode = this.feeCode;
      var msgCode = this.msgCode;
      if (!feeCode || !msgCode) {
        this.$toast("请填写完整信息");
        return;
      }
      var params = {
        userId: studentId,
        billKey: feeCode,
        orgId: schoolId,
        rand: this.uuid,
        picCode: msgCode,
        customerId:this.$store.state.user.userInfo.customerId
      };
      // var params = {
      //   userId: 1000,
      //   billKey: "37070020000000083575",
      //   orgId: 2,
      //   rand: 11111,
      //   picCode: "CTYWA"
      // };
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
      });
      
      getAppNonTaxPayUrl(params).then(data => {
          toast.clear();
        if (data && data.rsCode == "AAAAAAA") {
          this.$router.push({
            name:'feesManager/nonFees/urlCopy',
            query:{
              url:encodeURIComponent(data.url ||'')
            }
          })
          // window.location.href = data.url;
        }else{
          this.$toast(data.rsMsg||'请求失败');
          this.getGenPicCode()
        }
      });
    }
  }
};
</script>
<style scoped lang="less">
.wrap-big {
  background: #fff;
  min-height: 100%;
}
.line {
  height: 10px;
  background: #f4f5f7;
}
.btn-wrap {
  width: 100%;
  padding: 0 16px;
  margin-top: 300px;
  box-sizing: border-box;
}
.wrap {
  display: flex;
  align-items: center;
  box-sizing: border-box;
  padding-right: 15px;
}
.left {
  flex: 1;
}
.right {
  width: 90px;
}
/deep/.van-cell__title{
color:#20242A;
font-size:16px;
font-family:PingFangSC-Regular,PingFang SC;
}
/deep/.van-field__control{
font-size: 15px;
}
.van-button__text{
  font-size: 18px;
}
</style>