<template>
  <div class="mycard-wrap">
    <div class="head">
      <div class="schoolName">{{userInfo.schoolName}}</div>
      <div class="amount-tip">账户余额（元）</div>
      <div class="amount">
        <price-formate :value="amount" />
      </div>
    </div>
    <div class="line"></div>

    <van-cell v-for="(item , index) in cardList" :key="index">
      <div slot="icon" class="img-wrap">
        <van-image fit="contain" width="20px" height="20px" :src="index==0?icon1:icon2" />
      </div>
      <div class="title" slot="title">{{item.DEFNAME||'现金账户'}}</div>
      <div>
        <price-formate :value="item.CARDBALANCE" />
      </div>
    </van-cell>

    <van-cell is-link @click="goCardList">
      <van-icon slot="icon" size="18px" name="card" color="#F7B500" />
      <div class="title" slot="title">卡片</div>
    </van-cell>
  </div>
</template>

<script>
import priceFormate from "@/components/price-formate";
import {queryAccountList } from '@/API/packageHome/loss'
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
export default {
  data() {
    return {
      schoolName: "",
      amount: "0", //总金额
      //账户列表，  不是卡片列表
      cardList: [],
      icon1: require("@/assets/packageHome/card1.png"),
      icon2: require("@/assets/packageHome/card2.png")
    };
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    }
  },
  components: { priceFormate },
  mounted() {
    this.getInfo();
  },
  methods: {
    getInfo() {
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: "加载中"
      });
      var userInfo = this.userInfo;
      var params = {
        ORGID: userInfo.schoolId,
        ACCID: userInfo.customerId,
        customerId:userInfo.customerId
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
          if (card.length == 0) {
            this.$toast("未查询到有效账户");
            return;
          }
          var amount = 0; //总金额
          card.forEach(item => {
            amount += parseFloat(item.CARDBALANCE) || 0;
          });
          //金额加上钱包的钱
          var cardItem = card[0]; //现在默认 只有一个账户
          var wallets = cardItem.list || []; //钱包
          if (wallets.length > 0) {
            wallets.forEach((walleItem, index) => {
              walleItem.CARDNNAME = walleItem.CARDNNAME || `钱包${index + 1}`;
              amount += parseFloat(walleItem.CARDBALANCE) || 0;
            });
          }
          this.cardList = [...card, ...wallets]; //总列表为 账户 + 钱包
          this.amount = amount;
        } else {
          this.$toast(data.rsMsg || "请求失败");
        }
      });
    },
    goCardList() {
      this.$router.push({
        name: "packageHome/cardList"
      });
    }
  }
};
</script>

<style scoped>
.mycard-wrap {
  min-height: 100%;
  background: rgba(244, 245, 247, 1);
}
.head {
  height: 140px;
  background-color: #b52af1;
  box-sizing: border-box;
  padding: 0 16px;
  padding-top: 15px;
}

.schoolName {
  margin-bottom: 18px;
  font-size: 18px;
  color: rgba(255, 255, 255, 1);
  min-height: 18px;
}

.amount-tip {
  font-size: 14px;
  color: rgba(255, 255, 255, 1);
  line-height: 14px;
  margin-bottom: 10px;
}
.amount {
  height: 24px;
  font-size: 24px;
  font-weight: 500;
  color: rgba(255, 255, 255, 1);
  line-height: 24px;
}
.line {
  height: 10px;
  background: rgba(244, 245, 247, 1);
}
.title {
  padding-left: 8px;
}
.img-wrap {
  position: relative;
  top: 2px;
}
</style>