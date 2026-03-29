<template>
  <div class="loss-wrap">
    <div class="line"></div>
    <div class="hei-wrap">
      <div v-if="cardList.length==0 && !loading" class="nodata-wrap">暂无数据</div>
      <div class="card-wrap" v-if="cardList.length>0">
        <van-radio-group :border="false" :value=" checkCARDNO " >
          <van-cell-group :border="false">
            <van-cell
              v-for="item in cardList"
              :key="item.CARDNO"
              clickable
              center
              :data-name="item.CARDNO"
              @click="onClick(item.CARDNO)"
            >
              <van-icon slot="icon" size="24px" color="#B52AF1" name="card" />
              <div slot="title">
                <div class="card-name">{{item.CARDNNAME||"卡1"}}</div>
                <span class="card-num">{{item.CARDNO}}</span>
              </div>
              <van-icon
                  v-if="checkCARDNO==item.CARDNO "
                  slot="right-icon"
                  name="success"
                  size="20px"
                  color="#52DD82"
                />
            </van-cell>
          </van-cell-group>
        </van-radio-group>
      </div>
    </div>
    <div class="btn-wrap">
      <van-button :disabled="!checkCARDNO" type="primary" block round @click="confirm">确认挂失</van-button>
    </div>

    <passwd-num @pwdSuccess="setCardLoss" :show.sync="showPasswd" />
  </div>
</template>

<script>
import passwdNum from '@/components/passwd-num'
import {Base64} from '@/utils/encode/base64'
import {queryAccountList ,cardReportLoss} from '@/API/packageHome/loss'
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
export default {
  data() {
    return {
      checkCARDNO: "",
      cardList: [],
      loading: false,
      showPasswd: false
    };
  },
  components:{passwdNum},
  computed:{
      userInfo(){
          return this.$store.state.user.userInfo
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
          message: '加载中',
        });
      this.loading = true
      var userInfo = this.userInfo;
      var params = {
        ORGID: userInfo.schoolId,
        ACCID: userInfo.customerId,
        customerId:this.$store.state.user.userInfo.customerId
      };
       this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
      queryAccountList(newParams).then(data => {
        toast.clear();
        this.loading=false
        if (data && data.rsCode == "AAAAAAA") {
          var  resData = getSimpDecryptData(data.data)
          var card = resData.filter(function(item, index, arr) {
            // item.cardEnd = item.CARDNO.slice(-4)
            //ACCTTYPE 0卡片 1 账户 ，VALID 0 有效期内   ，CARDSTATE 4已挂失
            return (
              item.ACCTTYPE == "0" && item.VALID == "0" && item.CARDSTATE != "4"
            );
          });
          //选中第一个
          if (card.length > 0) {
            this.checkCARDNO =  card[0].CARDNO
          }
          this.cardList = card
        } else {
          this.$toast(data.rsMsg||'请求失败');
        }
      });
    },
    //选择卡片
    onClick(card) {
      this.checkCARDNO = card||''
    },
    //点击挂失
    confirm() {
      this.showPasswd = true
    },
    //正式 挂失接口
    setCardLoss(pwd) {
      var userInfo = this.userInfo;
      var passwd = pwd;
      var params = {
        CARDNO: this.checkCARDNO,
        pwd: Base64.encode(passwd),
        ORGID: userInfo.schoolId,
        TRANTYPE: "41",
        SYSCODE: "00",
        accId: userInfo.customerId,
        customerId:userInfo.customerId
      };
       const toast = this.$toast.loading({
          duration: 0, // 持续展示 toast
          forbidClick: true,
          message: '加载中',
        });
        this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
      cardReportLoss(newParams).then(data => {
         toast.clear();
        if (data && data.rsCode == "AAAAAAA") {
          this.$router.replace({
              name:'packageHome/success',
              query:{
                  message:'卡片挂失成功'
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
/* pages/person/card-loss/index.wxss */
.loss-wrap {
  background-color: #fff;
  min-height: 100%;
}
.line {
  height: 10px;
  background: rgba(244, 245, 247, 1);
}
.nodata-wrap {
  text-align: center;
  padding-top: 52px;
  min-height: 300px;
  box-sizing: border-box;
  color: rgba(71, 65, 65, 0.623);
}
.btn-wrap {
  box-sizing: border-box;
  padding: 0 22px;
}
.card-wrap {
  min-height: 250px;
}

.card-num {
  margin-left: 15px;
  color: rgba(91, 96, 102, 1);
}
.card-name {
  display: inline-block;
  min-width: 70px;
  vertical-align: middle;
  margin-left: 15px;
}
.icon-img {
  vertical-align: middle;
}
.hei-wrap {
  min-height: 300px;
}
</style>