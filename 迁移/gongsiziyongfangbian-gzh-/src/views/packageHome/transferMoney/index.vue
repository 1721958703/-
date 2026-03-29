<template>
  <div class="transfer-money">
    <div class="title">
      <div class="img-head">
        <van-image width="40" height="40" fit="cover" round use-loading-slot :src="recImg||head">
          <van-loading slot="loading" type="spinner" size="20" vertical />
        </van-image>
      </div>
      <div class="name">{{recCustName}}</div>
    </div>

    <div class="money-wrap">
      <div class="money-big">
        <div class="money-title">金额</div>
        <van-field
          v-model="amount"
          type="number"
          autofocus
          class="input-val"
          title-width="34px"
          @blur="regamountVal"
          auto-focus
          placeholder="请输入"
        >
          <div slot="label" class="money-label">￥</div>
        </van-field>
        <van-field
          v-model="remark"
          maxlength="20"
          autosize
          clearable
          type="textarea"
          placeholder="请添加备注（20字以内）"
        ></van-field>
      </div>
    </div>

    <passwd-num :show.sync="visible" @pwdSuccess="submit" />
    <div class="btn-wrap">
      <van-button block round type="primary" @click="payamount">确认转账</van-button>
    </div>
  </div>
</template>

<script>
import passwdNum from "@/components/passwd-num";
import {transfer} from  "@/API/packageHome/transfer";
import {Base64} from '@/utils/encode/base64'
import {getUUID,getEncryptData,getDecryptData ,getSimpDecryptData} from '@/utils/index'
 import {getKeyCode} from '@/API/common'

export default {
  data() {
    return {
      head: require("@/assets/packageHome/head.png"),
      recCustomerId: "", //收款人id
      recCustName: "", //用户姓名
      recImg: "", //用户头像
      amount: "",
      amountPass: true,
      remark: "",
      visible: false,

      rand:'',
    };
  },
 computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    }
  },
  components:{
      passwdNum
  },
  mounted() {
    var options = this.$route.query;
    this.recCustomerId = options.recCustomerId;
    this.recCustName = options.recCustName;
    this.recImg = options.recImg || "";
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
    regamountVal() {
      var reg = /(^[1-9]([0-9]+)?(\.[0-9]{1,2})?$)|(^(0){1}$)|(^[0-9]\.[0-9]([0-9])?$)/;
      var amount = this.amount;
      if (!reg.test(amount)) {
        this.amountPass = false
         this.$toast('请输入正确金额');
        return false;
      }
      var amountFloat = parseFloat(amount) || 0;
      if (amountFloat == 0) {
        this.amountPass = false
         this.$toast('请输入大于0的金额');
        return false;
      }else if(amountFloat > 1000){
        this.amountPass = false
         this.$toast('金额不能大于1000');
        
        return false
      }
      this.amountPass = true
      return true;
    },

    payamount() {
      var amountPass = this.regamountVal();
      if (!amountPass) {
        return;
      }
      this.visible = true
    },
    submit(pwd) {
      var password = pwd
      var userInfo =this.userInfo
      var params = {
        recvCustId: this.recCustomerId,
        payCustId: userInfo.customerId, //付款人：当前用户
        password: Base64.encode(password),
        amount: (this.amount * 100).toFixed(0),
        trRemarks: this.remark,
        customerId:this.$store.state.user.userInfo.customerId
      };
      var rand = this.rand
      var newParams = getEncryptData(params , rand)
     const toast = this.$toast.loading({
          duration: 0, // 持续展示 toast
          forbidClick: true,
          message: '加载中',
        });
      transfer(newParams).then(data => {
        toast.clear();
        if (data && data.rsCode == "AAAAAAA") {
          this.$router.replace({
              name:'packageHome/success',
              query:{
                  message:'转账成功'
              }
          })
        } else {
          this.$toast(data.rsMsg||'请求失败');
          this.getKeyCodeHand()
        }
      });
    }
  }
};
</script>

<style scoped>
.input-val /deep/ .van-cell__title{
    width: 30px;
}
.transfer-money{
    min-height: 100%;
  background-color: #fff;
}
.title{
  background-color: #f4f5f7;
  height: 137px;
  box-sizing: border-box;
  padding: 22px 32px 0;
}

.img-head{ 
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto;
}
.name{
  font-size:16px;
font-weight:400;
color:rgba(32,36,42,1);
text-align: center;
margin-top: 10px;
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
  position: relative;
  top: -2px;
}
.btn-wrap{
  padding: 0 19px;
  margin-top: 105px;
}
.input-val{
  /* font-weight: bold; */
  font-size: 18px;
}
</style>