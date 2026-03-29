

<template>
  <div class="wrap">
    <div class="line"></div>
    <van-cell title="费用类型" :value="feeInfo.typeName" />
    <van-cell title="费用名称" :value="feeInfo.title" />
    <van-cell title="费用金额" :value="feeInfo.amount" />
    <van-cell title="失效日期" :value="feeInfo.effectiveDate" />
    <van-cell title="费用编号" :value="feeInfo.payCostNo" />
    <van-cell title="缴费状态" :value="feeInfo.payStateVal" />
    <!-- 以下为支付完成后展示 -->
    <div v-if='feeInfo.payState != "1"'>
      <van-cell title="缴费渠道" :value="feeInfo.channelName" />
      <van-cell title="缴费时间" :value="feeInfo.payDate" />
      <van-cell title="缴费凭证" :value="feeInfo.payVoucher" />
    </div>

    <div v-if='feeInfo.payState == "1"' class="btn-wrap">
      <van-button @click="goPay" type="primary" round block>缴 费</van-button>
    </div>
  </div>
</template>

<script>
import {getConstInfo ,getAppPayPage} from '@/API/fee'
import {getUUID,getEncryptData,getSimpDecryptData} from '@/utils/index'
export default {
  data() {
    return {
      status: "",
      id: "",
      feeInfo: {
        id: "",
        typeName: "",
        title: "",
        amount: "",
        payState:'',  //2 已支付

        payStateVal:'',//订单状态
      }
    };
  },
  components: {},
  computed: {},
  mounted() {
    this.id = this.$route.query.id;
    // this.status = this.$route.query.status;
    this.getInfo();
  },
  methods: {
    getInfo() {
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: "加载中"
      });
      var params = {
        id: this.id,
        customerId:this.$store.state.user.userInfo.customerId
      };
    //    var rand = getUUID()
    // var newParams = getEncryptData(params, rand)
      getConstInfo(params).then(data => {
        toast.clear();
        if (data && data.rsCode == "AAAAAAA") {
          var resData = getSimpDecryptData(data.data)
          var money = parseFloat(resData.amount) || 0;
          resData.amount = (money / 100).toFixed(2);

          var map = {
            '0':'草稿',
            "1":'待缴费',
            "2":"已缴费",
            "3":"作废",
            "4":"已退费",
            "5":"待退费",
            "6":"退款失败"
          }
          var payState = resData.payState
          resData.payStateVal = map[payState] || payState

          this.feeInfo = resData;
        }else{
          this.$toast(data.rsMsg||'请求失败');
        }
      });
    },
    goPay() {
      var customerId = this.$store.state.user.userInfo.customerId;
      var params = {
          "userId":customerId,
          "id":this.feeInfo.id,
          "amount":this.feeInfo.amount ,
          "payCostNo":this.feeInfo.payCostNo,
          "createTime":this.feeInfo.createTime,
           orgId:this.feeInfo.orgId,
           custNo:this.feeInfo.custNo,
           "type":1
      };

this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: "加载中"
      });
      getAppPayPage(newParams).then(data => {
          toast.clear();
        if (data && data.rsCode == "AAAAAAA") {
           window.location = data.url;
        }else{
           this.$toast(data.rsMsg||'请求失败');
        }
      });
    }
  }
};
</script>
<style scoped lang="less">
/* pages/feesManager/feeInfo/index.wxss */
.wrap {
  min-height: 100%;
  background: #fff;
}
.line {
  background: #f4f5f7;
  height: 12px;
}
.btn-wrap {
  width: 100%;
  box-sizing: border-box;
  padding: 0 15px;
  margin-top: 100px;
}
/deep/.van-cell__title{
  font-size:16px;
font-family:PingFangSC-Regular,PingFang SC;
color: #20242A;
}
/deep/.van-cell__value{
  color: #91959A;
  font-size:15px;
  font-family:PingFangSC-Regular,PingFang SC;
}
.van-cell__value {
      min-width: 70%;
      span {
        display: inline-block;
        text-align: left;
        word-break: break-all;
      }
    }
.van-button__text{
  font-size: 18px;
}
</style>