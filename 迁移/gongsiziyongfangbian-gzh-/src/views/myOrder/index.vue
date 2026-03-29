
<template>
  <!--pages/myOrder/myOrder.wxml-->
<div>
    <van-list
        v-model="loading"
        :finished="finished"
        finished-text="没有更多了"
        :error.sync="error"
        error-text="请求失败，点击重新加载"
        :immediate-check="false"
        @load="getOrderList"
        >
       
        <div v-for="item in orderList" :key="item.orderId" style="margin-top:10px;">
        <div @click="toOrderDetail(item.orderId,item.schoolId)" class="com">
            <titleModule :isLink="true" :border="true" :valueClass="true" :name="item.schoolName" :more="item.orderStateValue"></titleModule>
        </div>
            <div class="my-order-container">
                <!-- <div class="order-price-color">{{item.orderStateValue}}</div> -->
                <div class="orderBox" @click="goCourseDetail(item.courseId,item.schoolId)">
                    <van-image fit="cover" width="110" height="80" class="orderImg" :src="item.courseImage||defaultImg">
                      <template v-slot:loading>
                        <van-loading type="spinner" size="20" />
                      </template>
                    </van-image>
                    <div class="order-card-right">
                        <div class="courseName">{{item.courseName}}</div>
                        <priceFormate class="order-price-color" :value="item.coursePrice"></priceFormate>
                    </div>
            </div>
                <div class="my-order-sum">
                    <div style="margin-bottom:14px;">共{{item.courseCount}}门课程 合计： <priceFormate class="order-price" :value="item.payAmt"></priceFormate></div>
                    <van-button plain color="#B52AF1" round size="small" v-if="item.orderState===1&&item.supportRefund==1"  @click="toApplyRefund(item.orderId,item.payAmt,item.schoolId)">申请退款</van-button>
                    <van-button plain color="#B52AF1" round size="small" v-if="item.orderState===0"  @click="submit(item.orderId,item.schoolId)">立即支付</van-button>
                </div>
            </div>
        </div>
     </van-list>   
</div>
</template>

<script>
import titleModule from '@/components/titleModule'
import {
  getOrderList,
  addOrderPay
} from '@/API/order'
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'

export default {
  data() {
    return {
      defaultImg:require('@/assets/images/courseMr.png'),
     id:null,
    finished:false,
    loading:false,
    error:false,
    pageNum:1,
    pageSize:10,
    orderList: []
    };
  },
  components: {
   titleModule
  },
  computed: {},
  mounted() {
      this.getOrderList()
  },
  methods: {
     // 获取订单列表
    async getOrderList(){
    var params = {
        pageSize:this.pageSize,
        pageNum:this.pageNum,
        studentId:this.$store.state.user.userInfo.studentId,
        schoolId:this.$store.state.user.userInfo.schoolId,
        customerId:this.$store.state.user.userInfo.customerId
    }
    this.loading = true;
    this.error = false;
     var rand = getUUID()
    var newParams = getEncryptData(params, rand)
    const res = await getOrderList(newParams)
    
    if(res && res.rsCode=='AAAAAAA'){
        var resList =  res.data.list  //接口返回数据
        var dataList = this.orderList // 此时的data数据
        var endList = []
        var finished = false
        if(this.pageNum == 1){
        endList = resList
        }else{
        endList = dataList.concat(resList)
        }
        if(resList.length < this.pageSize){
        finished = true
        }
        this.orderList=endList
        this.pageNum++
        this.finished=finished
        this.loading=false
        this.error = false;
    }else{
      this.$toast(res.rsMsg||'请求失败');
        this.finished = false;
        this.loading = false;
        this.error = true;
    }
    },
    //结算按钮
    submit(orderId,schoolId){
        var params={
              "studentId":this.$store.state.user.userInfo.studentId,
              "orderId":orderId,
              "schoolId":schoolId,
              "type":1,
              "customerId":this.$store.state.user.userInfo.customerId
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
    toOrderDetail(orderId,schoolId) {
        this.$router.push({
            name:"orderDetail",
        　　query:{
            orderId: orderId,
            schoolId:schoolId
          }
        }) 
       
    },
    toApplyRefund(orderId,payAmt,schoolId) {
         this.$router.push({
            name:"applyRefund",
            query:{
            orderId: orderId,
            payAmt:payAmt,
            schoolId:schoolId
          }
        }) 
       
    },
    goCourseDetail(courseId,schoolId){
      this.$router.push({
            name:"courseDetail",
            query:{
            courseId: courseId,
            schoolId:schoolId
          }
        }) 
  },
  }
};
</script>
<style scoped lang="less">
/* pages/myOrder/myOrder.wxss */
.my-order-container {
  background: #fff;
  border-radius: 5px;
  padding:0 15px;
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
.my-order-more {
  width: 100%;
  color: #8F8F8F;
  text-align: right;
  margin: 10px 0;
}

.my-order-sum {
  width: 100%;
  color: #181818;
  text-align: right;
  padding: 14px 0 16px;
}
.order-price-color {
 font-size:16px;
font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
  color: #FE3E23;
  text-align: right;
}
.order-price{
  color: #20242A;
  font-size:15px;
font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
text-align: right;
}
/deep/.van-button{
  padding: 8px 16px;
  font-size:14px;
font-family:PingFangSC-Regular,PingFang SC;

}
/deep/.van-button::before{
  border-radius:18px;
}
</style>