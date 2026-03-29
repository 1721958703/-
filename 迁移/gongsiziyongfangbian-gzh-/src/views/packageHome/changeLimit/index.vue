<template>
  <div class="change-wrap">
    <div class="title">消费限额修改</div>
    <div class="inp-wrap">
      <van-field
        style="background:#f4f5f7;border-radius:4px;"
        v-model="singleLimit"
        label="单笔限额"
        input-align="right"
        placeholder="请输入单笔限额"
        @blur="checkSingle"
        :border="false"
        type="number"
        :error="singleError"
      ></van-field>
    </div>
    <div class="inp-wrap">
      <van-field
        style="background:#f4f5f7;border-radius:4px;"
        v-model="dayLimit"
        label="单日限额"
        input-align="right"
        placeholder="请输入单日限额"
        :border="false"
        @blur="checkDay"
        type="number"
        :error="dayError"
      ></van-field>
    </div>

    <passwd-num @pwdSuccess="submit" :show.sync="showPwd" />

    <div class="btn-wrap">
      <van-button block round type="primary" @click="showPwdHand">修改</van-button>
    </div>
  </div>
</template>

<script>
import { consumeLimitModify } from "@/API/packageHome/changeLimit";
import { queryAccountList } from "@/API/packageHome/loss";
import { Base64 } from "@/utils/encode/base64";
import passwdNum from '@/components/passwd-num'
import {getUUID,getEncryptData,getSimpDecryptData} from '@/utils/index'
export default {
  data() {
    return {
      showPwd: false,
      singleLimit: "0.00",
      dayLimit: "0.00",
      carInfo: "",

      singleError: false,
      dayError: false
    };
  },
  computed:{
      userInfo(){
          return this.$store.state.user.userInfo
      }
  },
  components:{passwdNum},
  mounted() {
    this.getInfo();
  },
  methods: {
    getInfo() {
       const toast = this.$toast.loading({
          duration: 0, // 持续展示 toast
          forbidClick: true,
          message: '加载中',
        });
      var userInfo = this.userInfo
      var params = {
        ORGID: userInfo.schoolId,
        ACCID: userInfo.customerId,
        customerId:this.$store.state.user.userInfo.customerId
      };
      this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
      queryAccountList(newParams).then(data => {
        toast.clear();
        if (data && data.rsCode == "AAAAAAA") {
          var resData = getSimpDecryptData(data.data)
          var card = resData.filter(function(item, index, arr) {
            //aCCTTYPE 0卡片 1 账户 ，vALID 0 有效期内   ，cARDSTATE 4已挂失
            return item.ACCTTYPE == "1";
          });
          if (card.length > 0) {
            var carItem = card[0];
            var singleLimit = parseFloat(carItem.CONSUMELIMITONCE) || 0; //单笔
            singleLimit = (singleLimit / 100).toFixed(2);
            var dayLimit = parseFloat(carItem.CONSUMESUMLIMIT) || 0; //单日
            dayLimit = (dayLimit / 100).toFixed(2);
            this.carInfo = carItem
            this.singleLimit = singleLimit
            this.dayLimit = dayLimit
          } else {
             this.$toast('未查询到有效账户');
          }
        } else {
          this.$toast(data.rsMsg||'请求失败');
        }
      });
    },
    checkSingle() {
      var singleLimit = this.singleLimit;
      var numLimit = parseFloat(singleLimit) || 0;
      var formate = numLimit.toFixed(2);
      var isPass = this.checkMoney(singleLimit);
      if (!isPass) {
         this.$toast("请输入正确且大于0的金额");
      } else {
        singleLimit = formate;
      }
      this.singleError = !isPass
      this.singleLimit = singleLimit
    },
    checkDay() {
      var dayLimit = this.dayLimit;
      var numLimit = parseFloat(dayLimit) || 0;
      var formate = numLimit.toFixed(2);
      var isPass = this.checkMoney(dayLimit);
      if (!isPass) {
         this.$toast("请输入正确且大于0的金额");
      } else {
        dayLimit = formate;
      }
      this.dayError = !isPass
      this.dayLimit = dayLimit
    },
    checkMoney(money) {
      var reg = /(^[1-9]([0-9]+)?(\.[0-9]{1,2})?$)|(^(0){1}$)|(^[0-9]\.[0-9]([0-9])?$)/;
      var val = money;
      var valNum = parseFloat(val) || 0;
      if (!reg.test(val)) {
        return false;
      }
      if (valNum == 0) {
        return false;
      }
      return true;
    },
    showPwdHand() {
      var sigleVal = parseFloat(this.singleLimit) || 0;
      var dayLimit = parseFloat(this.dayLimit) || 0;
      if (
        this.singleError ||
        this.dayError ||
        sigleVal == 0 ||
        dayLimit == 0
      ) {
         this.$toast("请输入正确且大于0的金额");
        return;
      }

    if(sigleVal > 9999){
       this.$toast("单笔限额不能大于9999");
       return 
    }
    if(dayLimit > 9999){
        this.$toast("单日限额不能大于9999");
        return 
    }

      if (sigleVal > dayLimit) {
          this.$toast("单笔限额不能大于单日限额");
        return;
      }
      
      this.showPwd = true
    },
    submit(pwd) {
      var pwd =pwd;
       const toast = this.$toast.loading({
          duration: 0, // 持续展示 toast
          forbidClick: true,
          message: '加载中',
        });
      var userInfo =this.userInfo
      var params = {
        cardNo: this.carInfo.CARDNO,
        orgId: userInfo.schoolId,
        customerId: userInfo.customerId,
        limitOnce: this.singleLimit * 100,
        limitToday: this.dayLimit * 100,
        acctType: "1",
        limitOncePwd: Base64.encode(pwd)
      };
      this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
      consumeLimitModify(newParams).then(data => {
         toast.clear();
        if (data && data.rsCode == "AAAAAAA") {
           this.$router.replace({
              name:'packageHome/success',
              query:{
                  message:'修改成功'
              }
          })
        } else {
           this.$toast(data.rsMsg||'请求失败');
        }
      });
    }
  }
};
</script>

<style scoped>
.change-wrap {
  background-color: #fff;
  min-height: 100%;
}
.title {
  font-size: 21px;
  font-weight: 500;
  color: rgba(34, 34, 34, 1);
  padding: 18px 0 22px 16px;
}
.inp-wrap {
  padding: 0 16px;
  margin-bottom: 16px;
}
.btn-wrap {
  padding: 0 16px;
  margin-top: 124px;
  box-sizing: border-box;
}
</style>