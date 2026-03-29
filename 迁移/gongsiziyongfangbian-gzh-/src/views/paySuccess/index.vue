
<template>
  <!--pages/userActive/setPassword/setPassword.wxml-->
  <div class="wrap">
    <van-steps v-if="status==true" direction="vertical" :active="0" active-color="#3ad179">
    <van-step>
        <h3>支付成功</h3>
    </van-step>
    <van-step>
        <h3>支付单位处理中</h3>
        <p>预计一小时到账，部分订单可能出现延迟，以实际到账时间为准</p>
    </van-step>
    <van-step>
        <h3>支付金额到账</h3>
    </van-step>
    </van-steps>
    <van-steps v-if="status==false" direction="vertical" :active="0" active-color="#3ad179">
    <van-step>
        <h3>处理中</h3>
    </van-step>
    
    </van-steps>
    <!-- <div v-if="status==false" style="padding-top:100px;font-size:20px;text-align:center;color: #8F8F8F;">

    </div> -->
    <div class="btn-wrap">
        <van-button  block round type="primary" @click="successTo">返回首页</van-button>
    </div>
  </div>
</template>

<script>

import {getCostInfo} from '@/API/fee'
import {getRedirectResult} from '@/API/order'
export default {
  data() {
    return {
      merOrderNo:'',
      type:'',
      status:null
    };
  },

  components: {
   
  },
  computed: {},
  mounted() {
     this.merOrderNo = this.$route.query.merOrderNo || ''
     this.type = this.$route.query.type || ''
     this.success()
  },
  methods: {
    success(){
      if(this.type=="1"){
        this.getFeeStatus()
      }else{
        this.getPayStatus()
      }
    },
    //缴费回调
    getFeeStatus(){
        const toast = this.$toast.loading({
          duration: 0, // 持续展示 toast
          forbidClick: true,
          message: "加载中"
        });
        getCostInfo({"payCostNo":this.merOrderNo,"customerId":this.$store.state.user.userInfo.customerId}).then(data => {
          if (data && data.rsCode == "AAAAAAA") {
            toast.clear();
            if(data.data.payState==="2"){
              this.status=true
            }else{
              this.status=false
            }
          }else{
            this.$toast(data.rsMsg||'请求失败');
          }
        });
    },
  //支付回调
  getPayStatus(){
    const toast = this.$toast.loading({
          duration: 0, // 持续展示 toast
          forbidClick: true,
          message: "加载中"
        });
        getRedirectResult({"merOrderNo":this.merOrderNo,"customerId":this.$store.state.user.userInfo.customerId}).then(data => {
          if (data && data.rsCode == "AAAAAAA") {
            toast.clear();
            if(data.data.payState===1||data.data.payState===3){
              this.status=true
            }else{
              this.status=false
            }
          }else{
            this.$toast(data.rsMsg||'请求失败');
          }
        });
  },
    successTo: function () {
    
        this.$router.replace({
            name:'login/getUserInfo'
        })
      
    }
  }
};
</script>
<style scoped lang="less">
.wrap{
    height: 100%;
    background-color: #fff;
    padding: 0 20px;
}

.wrap .van-steps--vertical{
   padding: 20px 0 20px 42px;

}
.van-button__text{
  font-size: 18px;
}
.wrap /deep/.van-step--vertical .van-step__circle-container{
    font-size: 16px;
    position: absolute;
    top:35px;
    left: -25px;
}
.wrap /deep/.van-step__line{
    top:35px;
    left: -25px;
}
.wrap /deep/.van-step__circle{
    width: 10px;
    height: 10px;
}
h3{
    color: #1c1c1c;
    font-size: 16px;
}
.btn-wrap{
  padding-top:100px;
}
</style>