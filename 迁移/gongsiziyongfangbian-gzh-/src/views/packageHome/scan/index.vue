<template>
  <div class="scan-wrap">
    <div class="title">
      <div class="name-wrap">
        <div class="mer-name">付款给商户</div>
        <div class="mer">{{merName}}</div>
      </div>
      <div class="img-head">
        <van-image
          width="40"
          height="40"
          fit="cover"
          round
          use-loading-slot
          :src="merImg  || merImgDefault"
        >
          <van-loading slot="loading" type="spinner" size="20" vertical />
        </van-image>
      </div>
    </div>

    <div class="money-wrap">
      <div class="money-big">
        <div class="money-title">金额</div>
        <van-field
          v-model="amount"
          type="number"
          readonly
          autofocus
          class="input-val"
          title-width="34px"
          @blur="regamountVal"
          :error="!amountPass"
          placeholder="请输入"
        >
          <div slot="label" class="money-label">￥</div>
        </van-field>

        <!-- <van-field model:value="{{ remark }}" 
		wx:if='{{!visible}}'
    maxlength='20'
    autosize
    clearable
    type='textarea'
    placeholder="请添加备注（20字以内）">
        </van-field>-->
      </div>
    </div>

    <passwd-num :show.sync="visible" @pwdCancel="cancel" @pwdSuccess="submit" />
    <div class="btn-wrap">
      <van-button block round :disabled="!merNo" type="primary" @click="payamount">确认付款</van-button>
    </div>
  </div>
</template>

<script>
import {activeScanQRCodeAndPay, getMerInfoByCode} from "@/API/packageHome/scanResult";
import { getQueryStringByVal } from "@/utils/index";
import { Base64 } from "@/utils/encode/base64";
import passwdNum from "@/components/passwd-num";

export default {
  data() {
    return {
      qrcode: "", //扫出的二维码
      matchArr: [], //第0个 序列号  ， 1 终端号    ，4交易类型  ，5钱
      merName: "",
      merNo: "", //商户编号
      merImg: "",
      amount: "",
      amountPass: true,
      remark: "",
      visible: false,
      merImgDefault:require('@/assets/packageHome/mer-img.png')
    };
  },
   computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    }
  },
  components:{passwdNum},
  mounted() {
    var options = this.$route.query;
    this.initQrcode(options);
  },
  methods: {
    initQrcode(options) {
      var qrcode = options.qrcode || "";
    //   qrcode ='http://www.heidouyun.com/wx_hdy/wxAuthorityHandler.do?wechatNo=gh_90ac736d34c3&operatorId=100001&p=FFFF000102014978-111-179784276-51-0-80'
      qrcode = decodeURIComponent(qrcode);
      console.log("qrcode:", qrcode);
      //普通浏览器 最后会有 9位乱码
      // qrcode = qrcode.slice(0,-9)
      var matchCode = getQueryStringByVal(qrcode, "p");
      var matchArr = matchCode.split("-");
      var amount = matchArr[5] || 0;
      amount = parseFloat(amount);
      amount = (amount / 100).toFixed(2);
      this.qrcode = qrcode;
      this.matchArr = matchArr;
      this.amount = amount;
      this.getMerInfo(); //获取商户信息
    },
    //获取商户信息
    getMerInfo() {
      var matchArr = this.matchArr;
      var params = {
        HDSERIAL: matchArr[0], // 硬件序列号
        TERMNO: matchArr[1] ,// TERMNO
        ORGID:this.userInfo.schoolId,
        customerId:this.$store.state.user.userInfo.customerId
      };
      console.log("获取商户信息参数：", params);
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: "加载中"
      });
      getMerInfoByCode(params).then(res => {
        toast.clear();
        if (res && res.rsCode == "AAAAAAA") {
          var data = res;
          console.log("获取商户信息结果：", data);
          this.merNo = data.MERCHANTNO; //商户编号
          this.merName = data.MERCHANTNAME; //商户名称
        } else {
          this.$toast(res.rsMsg || "请求失败");
        }
      });
    },

    regamountVal() {
      var reg = /(^[1-9]([0-9]+)?(\.[0-9]{1,2})?$)|(^(0){1}$)|(^[0-9]\.[0-9]([0-9])?$)/;
      var amount = this.amount;
      if (!reg.test(amount)) {
        this.amountPass = false;
        this.$toast("请输入正确金额");
        return false;
      }
      var amountFloat = parseFloat(amount) || 0;
      if (amountFloat == 0) {
        this.amountPass = false;
        this.$toast("请输入大于0的金额");
        return false;
      }
      this.amountPass = true;
      return true;
    },

    payamount() {
      var amountPass = this.regamountVal();
      if (!amountPass) {
        return;
      }
      this.visible = true;
    },
    cancel() {
      this.visible = false;
    },
    submit(e) {
      var password = e;
      password = Base64.encode(password);
      var userInfo = this.userInfo
      var params = {
        qrcode: this.qrcode,
        amount: (this.amount * 100).toFixed(0),
        name: userInfo.name,
        password,
        payOrgId: userInfo.schoolId, //付款人机构Id
        userId: userInfo.customerId, // 付款人用户Id
        customerId:this.$store.state.user.userInfo.customerId,
        payType: 1, //支付渠道 1联机账户； 2 I类账户； 3 II/III类账户
        merchantNo: this.merNo, //商户号
        remark: this.remark
      };
      console.log("支付参数：", params);
      var merImg = this.merImg || "";
      var merName = this.merName || "";
      var url = `packageHome/scanSuccess`;
       const toast = this.$toast.loading({
          duration: 0, // 持续展示 toast
          forbidClick: true,
          message: '加载中',
        });
      activeScanQRCodeAndPay(params).then(data => {
         toast.clear();
        if (data && data.rsCode == "AAAAAAA") {
          this.$route.replace({
              name:url,
              query:{
                  status:"0",
                  merName,
                  merImg,
                  oriAmount:data.oriAmount,
                  amount:data.amount
              }
          })
        } else {
           this.$route.replace({
              name:url,
              query:{
                  status:"1",
                  errMsg:data.rsMsg || "接口错误"
              }
          })
        }
      });
    }
  }
};
</script>

<style scoped>
.scan-wrap{
    min-height: 100%;
  background-color: #fff;
}
.input-val /deep/ .van-cell__title{
    width: 30px;
}
.title{
  background-color: #f4f5f7;
  height: 112px;
  box-sizing: border-box;
  padding: 27px 32px 0;
  display: flex;
}
.name-wrap{
  flex: 1;
}
.img-head{ 
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
}
.mer-name{
  font-size:16px;
font-weight:500;
color:rgba(32,36,42,1);
margin-bottom: 7px;
}
.mer{
  font-size:14px;
font-weight:400;
color:rgba(32,36,42,1);
}

.money-wrap{
  background:rgba(255,255,255,1);
border-radius:17px 17px 0px 0px;
  position: relative;
  z-index: 1;
  top: -17px;
  overflow: hidden;
}
.money-big{
  padding:24px  16px 0;
  box-sizing: border-box;
  min-height: 250px;
}
.money-title{
  padding: 0 16px;
  font-size:18px;
font-weight:400;
color:rgba(46,46,46,1);
margin-bottom: 11px;
}
.money-wrap .money-label{
  color: #000;
  font-size: 25px;
  min-width: 34px;
  /* font-weight: bold; */
  width: 34px;
}
.btn-wrap{
  padding: 0 19px;
  margin-top: 10px;
}
.input-val{
  /* font-weight: bold; */
  font-size: 18px;
}
</style>