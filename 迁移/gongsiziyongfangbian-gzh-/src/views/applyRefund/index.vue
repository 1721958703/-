
<template>
 <!--pages/applyRefund/applyRefund.wxml-->
 <div>
   <div class="my-order-container" v-for="item in orderDetail.respModelList" :key='item.orderId'>
		<div class="title">退款商品</div>
		<div class="orderBox">
			<van-image fit="cover" widtth="110" height="84" class="orderImg" :src="item.courseImage">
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
    <van-cell title="退款金额" title-style="color:#20242A;font-size:14px;">
        <div class="order-price-color"><priceFormate class="order-price-color order-price" :value="payAmt"></priceFormate></div>
    </van-cell>
    <div style="margin-top:10px;">
        <van-field label-class="label-class" v-model="remarks" :error="hasClickBtn" required label="退款说明" type="textarea" placeholder="请描述退款原因……" autosize maxlength="50" show-word-limit @input="onchange"/>
    </div>
    <div class="btn-wrap">
        <van-button  block round type="primary" @click="applyRefund">申请退款</van-button>
    </div>
</div>
</template>

<script>
import {getOrderDetail,addOrderApplyRefund} from '@/API/order'
export default {
  data() {
    return {
    remarks: '',
    payAmt:'',
     orderDetail: {},
    hasClickBtn: false
    };
  },
  components: {
   
  },
  computed: {
   
  },
  mounted() {
    this.getOrderDetail()
     this.payAmt=parseInt(this.$route.query.payAmt)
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
    onchange(){
      this.hasClickBtn= false
    },
    applyRefund() {
      if(this.remarks.trim()==''){
        this.remarks=''
        this.hasClickBtn= true
      }else{
          var params={
            "studentId":this.$store.state.user.userInfo.studentId,
            "orderId":parseInt(this.$route.query.orderId),
            "schoolId":parseInt(this.$route.query.schoolId),
            "remarks":this.remarks,
            customerId:this.$store.state.user.userInfo.customerId
            } 
            const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
        addOrderApplyRefund(params).then(data=>{
                toast.clear();
            if(data&&data.rsCode=='AAAAAAA'){
                this.$router.replace({
                    name:'success',
                    query:{
                        message: '申请提交成功',
                        otherText:'请等待商户审核',
                        backWord:'确定',
                        path:'myOrder'
                    }
                })
            }else{
               this.$toast(data.rsMsg||'请求失败');
            }
        })
      }
        
       
    },
  }
};
</script>
<style scoped lang="less">
/* pages/applyRefund/applyRefund.wxss */
.title{
color: #20242A;
font-size:14px;
font-family:PingFangSC-Regular,PingFang SC;
font-weight:400;
}
.btn-wrap{
  margin-top: 100px;
  padding: 0 15px;
}
.my-order-container {
  background: #fff;
  border-radius: 3px;
  padding:13px 16px 0;
  margin: 10px 0;
}
.my-order-container .orderBox /deep/.van-image {
  width: 110px;
  height: 84px;
  border-radius: 3px;
  overflow:hidden ;
}
.com{   
  background-color:#fff;
  padding: 10px 4px 0;
}
.orderBox {
  border-bottom: 1px solid #B5B5B5;
  padding:12px 0;
  display: flex;
}
.orderBox:last-child{
  border-bottom:0;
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
  font-size:14px;
}
/deep/.label-class{
 color:#20242A;font-size:14px;
}
/deep/.van-button__text{
  font-size: 18px;
}
</style>