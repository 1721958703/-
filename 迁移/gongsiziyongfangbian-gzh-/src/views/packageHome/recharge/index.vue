<template>
  <div class="recharge-wrap">
    <div class="cel-wrap">
      <van-cell :value="carBanlance" :border="false">
        <div class="title-wrap" slot="title">
          <div class="img-wrap">
            <van-image width="20px" height="20px" :src="cardImg" fit="contain" />
          </div>
          <div>现金账户</div>
        </div>
      </van-cell>
    </div>
    <div class="line"></div>

    <div class="money-wrap">
      <div
        :class="{money:true,active:item.id==checkItem.id}"
        v-for="item in list"
        :key="item.id"
        data-item="item"
        @click="checkItemHand(item)"
      >{{item.money}}</div>
    </div>

    <passwd-num @pwdSuccess="charge" :show="showPwd" />

    <div class="btn-wrap">
      <van-button
        :disabled="!checkItem.id || !carInfor.CARDNO"
        block
        round
        type="primary"
        @click="showPwdHand"
      >确认充值</van-button>
    </div>
  </div>
</template>

<script>
import passwdNum from '@/components/passwd-num'
import {createLoadOrder} from '@/API/packageHome/recharge'
import {queryAccountList} from '@/API/packageHome/loss'
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
export default {
    data(){
        return{
             showPwd: false,
            carInfor: '', //账户信息
            carBanlance:'0.00',
            list: [
                { id: 1, money: 10 },
                {id: 2,money: 30},
                {id: 3,money: 50},
                {id: 4,money: 100},
                {id: 5,money: 200},
                {id: 6,money: 500},
              ],
            checkItem: '',

            cardImg:require('@/assets/images/home-card.png')
        }
    },
   computed:{
      userInfo(){
          return this.$store.state.user.userInfo
      }
  },
    components:{passwdNum},
    mounted(){
         this.getCartList()
    },
    methods:{
        //获取账户信息
  getCartList() {
    const toast = this.$toast.loading({
          duration: 0, // 持续展示 toast
          forbidClick: true,
          message: '加载中',
        });
    var userInfo= this.userInfo
    var params = {
      ORGID: userInfo.schoolId,
      ACCID: userInfo.customerId,
      customerId:this.$store.state.user.userInfo.customerId
    }
    this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
    queryAccountList(newParams).then(data => {
       toast.clear();
      if (data && data.rsCode == "AAAAAAA") {
        var resData = getSimpDecryptData(data.data)
        var card = resData.filter(function (item, index, arr) {
          //aCCTTYPE 0卡片 1 账户 ，vALID 0 有效期内   ，cARDSTATE 4已挂失
          return item.ACCTTYPE == "1"
        });
        if (card.length > 0) {
          var carItem = card[0]
          var money = parseFloat(carItem.CARDBALANCE)||0
          money = (money/100).toFixed(2)
          this.carInfor = carItem
          this.carBanlance = money
        } else {
           this.$toast('未查询到有效账户');
        }
      } else {
         this.$toast(data.rsMsg||'请求失败');
      }
    })
  },

  checkItemHand(item) {
    this.checkItem = item
  },
  showPwdHand() {
    //   this.showPwd = true
      this.charge()
  },
  //充值
  charge(pwd) {
    var pwd = pwd
     const toast = this.$toast.loading({
          duration: 0, // 持续展示 toast
          forbidClick: true,
          message: '加载中',
        });
    var userInfo = this.userInfo
    var params = {
      custId: userInfo.customerId,
      customerId:this.$store.state.user.userInfo.customerId,
      tranAmt: this.checkItem.money * 100, //分
      orgId:userInfo.schoolId,
      appType:'1' ,//1 公众号 2小程序   
    }
    this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
    createLoadOrder(newParams).then(data => {
       toast.clear();
      if (data && data.rsCode == 'AAAAAAA') {
         window.location = data.url;
      } else {
         this.$toast(data.rsMsg||'请求失败');
      }
    })
  },
    }
};
</script>

<style scoped>
.recharge-wrap {
  background-color: #fff;
  min-height: 100%;
}
.cel-wrap {
  position: relative;
}
.cel-wrap:before {
  position: absolute;
  content: "";
  display: block;
  top: 0;
  left: 0;
  height: 0;
  width: 100%;
  border-top: solid 1px #ebedf0;
  z-index: 1;
  transform: scaleY(0.5);
}
.title-wrap {
  height: 24px;
  display: flex;
  align-items: center;
}
.img-wrap {
  margin-right: 9px;
  width: 20px;
  height: 25px;
}
.line {
  height: 10px;
  background: rgba(244, 245, 247, 1);
}
.money-wrap {
  display: flex;
  justify-content: space-between;
  box-sizing: border-box;
  padding: 16px;
  flex-wrap: wrap;
}
.money {
  width: 30%;
  height: 56px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  background: rgba(244, 245, 247, 1);
  border-radius: 2px;
  font-size: 18px;
  color: rgba(34, 34, 34, 1);
}
.active {
  background: rgba(181, 42, 241, 1);
  color: #fff;
}
.btn-wrap {
  box-sizing: border-box;
  padding: 0 16px;
  margin-top: 175px;
}
</style>