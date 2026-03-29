
<template>
  <!--pages/orderDetail/orderDetail.wxml-->
<div>
	<div class="state">
		<!-- <van-icon name="passed" size="30" color="#fff" style="float:left;margin-top:10px;"/> -->
		<span>{{orderDetail.orderStateValue}}</span>
	</div>
  <div style="background-color:#fff;">
    <div class="schooName">{{orderDetail.schoolName}}</div>
  </div>
	
	<div class="my-order-container" v-for="item in orderDetail.respModelList" :key='item.orderId'>
		<!-- <div class="order-price-color">{{item.orderStateValue}}</div> -->
		<div class="orderBox">
			<van-image fit="cover" widtth="110" height="84" class="orderImg" :src="item.courseImage||defaultImg">
        <template v-slot:loading>
          <van-loading type="spinner" size="20" />
        </template>
      </van-image>
			<div class="order-card-right">
				<div class="courseName">{{item.courseName}}</div>
				<priceFormate class="order-price-color" :value="item.coursePrice"></priceFormate>
			</div>
		</div>
	</div>
	<div style="margin-top:10px;">
		<van-cell title="订单编号" value-class="valueClass" title-style="color:#20242A;font-size:14px;" :value="orderDetail.orderCode" />
		<van-cell title="下单时间" value-class="valueClass" title-style="color:#20242A;font-size:14px;" :value="orderDetail.createTime" />
		<van-cell title="支付时间" value-class="valueClass" title-style="color:#20242A;font-size:14px;" :value="orderDetail.payTime" />
	</div>
	<div style="margin-top:10px">
		<van-cell title="商品金额" title-style="color:#20242A;font-size:14px;" >
			<priceFormate class="order-price" :value="orderDetail.totalAmt"></priceFormate>
		</van-cell>
		<van-cell title="实付金额" title-style="color:#20242A;font-size:14px;" >
			<priceFormate class="order-price" :value="orderDetail.payAmt"></priceFormate>
		</van-cell>
	</div>
	<div style="background-color:#fff;text-align:right;padding:15px;" v-if="orderDetail.orderState===1&&orderDetail.supportRefund==1">
	<van-button plain color="#B52AF1" round size="small" @click="toApplyRefund(orderDetail.payAmt)">申请退款</van-button>
	</div>
	<div style="background-color:#fff;text-align:right;padding:15px;" v-if="orderDetail.orderState==0">
	<van-button plain color="#B52AF1" round size="small" @click="submit">立即支付</van-button>
	</div>
</div>
</template>

<script>
import {getOrderDetail,addOrderPay}  from '@/API/order'
export default {
  data() {
    return {
     orderId:null,
    orderDetail: {},
    defaultImg:require('@/assets/images/courseMr.png'),
    };
  },
  components: {
   
  },
  computed: {},
  mounted() {
     this.getOrderDetail()
  },
  methods: {
   
    // 获取订单详情
    async getOrderDetail() {
        let params = {
        orderId:parseInt(this.$route.query.orderId),
        schoolId:parseInt(this.$route.query.schoolId),
        customerId:this.$store.state.user.userInfo.customerId
        }
         const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
        const res = await getOrderDetail(params)
        toast.clear();
        if (res && res.rsCode=='AAAAAAA') {
             
        this.orderDetail=res.data
        }else{
           this.$toast(res.rsMsg||'请求失败');
        }
    },
     //结算按钮
    submit(){
        var params={
            "studentId":this.$store.state.user.userInfo.studentId,
            "orderId":parseInt(this.$route.query.orderId),
            "schoolId":parseInt(this.$route.query.schoolId),
            "customerId":this.$store.state.user.userInfo.customerId,
            "type":1
            } 
            const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
        addOrderPay(params).then(data=>{
           toast.clear();
            if(data&&data.rsCode=='AAAAAAA'){
               
                window.location.href=data.data.url
            
            }else{
               this.$toast(data.rsMsg||'请求失败');
            }
        })
       
    },
    toApplyRefund(payAmt) {
       this.$router.push({
            name:"applyRefund",
            query:{
            orderId: parseInt(this.$route.query.orderId),
            payAmt:payAmt,
            schoolId:parseInt(this.$route.query.schoolId)
          }
        }) 
    },
  }
};
</script>
<style scoped lang="less">
/* pages/orderDetail/orderDetail.wxss */
.state{
  background-color: #B52AF1;
  height: 50px;
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  padding:0 15px;
  line-height: 50px;
}
.my-order-container {
  background: #fff;
  border-radius: 3px;
  padding:0 16px;
}
.my-order-container .orderImg {
  width: 110px;
  height: 84px;
  border-radius: 3px;
}
.my-order-container .orderBox /deep/.van-image{
    width: 110px;
  height: 84px;
  border-radius: 3px;
  overflow: hidden;
}
.schooName{
  
  font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
  font-size: 17px;
  color: #20242A;
  margin: 0 16px;
  padding: 20px 0 13px;
  border-bottom: 1px solid #B5B5B5;
}
.orderBox {
  border-bottom: 1px solid #B5B5B5;
  padding:12px 0;
  display: flex;
}
.orderBox:last-child{
  border-bottom:0;
}
.my-order-card {
  border-bottom: 1px solid #8F8F8F;
}
.order-card-right {
  width: 100%;
  flex:1;
  flex-direction: column;
  justify-content: space-between;
  padding: 5px 0 0 15px;
}
.order-card-right .courseName{
  color: #20242A;
  margin-bottom: 18px;
  font-size:14px;
font-family:PingFangSC-Regular,PingFang SC;
}
.order-price-color {
 font-size:16px;
font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
  color: #FE3E23;
  text-align: right;
}
.order-price{
font-size:12px;
font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
  color: #20242A;
  text-align: right;
}
.valueClass{
  color: #91959A;
  font-size:12px;
font-family:PingFangSC-Regular,PingFang SC;
}
/deep/.van-button{
  padding: 5px 16px;
  font-size:14px;
font-family:PingFangSC-Regular,PingFang SC;

}
/deep/.van-button::before{
  border-radius:18px;
}
</style>