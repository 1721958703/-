<template>
  <div>
    <div class="wrap" v-if="cardList && cardList.length>0">
      <div
        v-for="(item , index) in cardList"
        :class="['item', index==0?'bg1':'bg2',{disabled:item.CARDSTATE==4}]"
        :key="item.cardNo"
      >
        <div class="left">
          <div>{{item.CARDNNAME||'卡片'}}</div>
          <div class="card-num">({{item.CARDNO}})</div>
        </div>
        <div :class="['right' ,item.CARDSTATE==4?'loss':'']">{{item.CARDSTATE==4?"挂失":"正常"}}</div>
        <van-icon class="icon" color="#fff" size="90px" name="gem" />
      </div>
    </div>
    <div class="no-data" v-else>暂无数据</div>
  </div>
</template>

<script>
import { queryAccountList } from "@/API/packageHome/loss";
import {getUUID,getEncryptData,getSimpDecryptData} from '@/utils/index'
export default {
  data() {
    return {
      cardList: []
    };
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    }
  },
  mounted() {
    this.getInfo();
  },
  methods: {
    //获取卡列表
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
        customerId:this.$store.state.user.userInfo.customerId
      };
      this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
      queryAccountList(newParams).then(data => {
        if (data && data.rsCode == "AAAAAAA") {
          toast.clear();
          var resData = getSimpDecryptData(data.data)
          var card = resData.filter(function(item, index, arr) {
            //ACCTTYPE 0卡片 1 账户 ，VALID 0 有效期内   ，CARDSTATE 4已挂失
            return item.ACCTTYPE == "0" && item.VALID == "0";
          });
          this.cardList = card;
        } else {
          this.$toast(data.rsMsg || "请求失败");
        }
      });
    }
  }
};
</script>

<style scoped>
.wrap {
  box-sizing: border-box;
  padding: 16px;
}
.item {
  box-sizing: border-box;
  padding: 0 18px 0 16px;
  border-radius: 2px;
  height: 80px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
}
.bg1 {
  background: rgba(181, 42, 241, 1);
}
.bg2 {
  background: rgba(255, 159, 0, 1);
}
.disabled {
  opacity: 0.5;
}

.left {
  flex: 1;
  font-size: 16px;
  font-weight: 400;
  color: rgba(255, 255, 255, 1);
  position: relative;
  z-index: 2;
  top: -7px;
}
.card-num {
  font-size: 14px;
  font-weight: 400;
  color: rgba(255, 255, 255, 1);
  margin-top: 3px;
}
.right {
  position: relative;
  z-index: 2;
  width: 37px;
  height: 37px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: space-around;
  font-size: 12px;
  font-weight: 400;
  color: rgba(32, 36, 42, 1);
  background: rgba(255, 255, 255, 0.9);
}
.loss {
  color: rgba(224, 32, 32, 1);
}
.icon {
  position: absolute;
  right: 44px;
  top: 22px;
  opacity: 0.1;
}

.no-data {
  font-size: 14px;
  color: #999;
  box-sizing: border-box;
  padding: 30px 0;
  text-align: center;
}
</style>