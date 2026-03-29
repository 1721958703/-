
<template>
   		<div class="orderBox">
        <van-image fit='cover' class='orderImg' width="110" height="84" :src="data.courseImage||defaultImg">
          <template v-slot:loading>
            <van-loading type="spinner" size="20" />
          </template>
        </van-image>
				<div class="order-card-right">
					<div class="courseName">{{data.courseName}}</div>
					<priceFormate class="order-price-color" :value="data.coursePrice"></priceFormate>
				</div>
		</div>
</template>

<script>

export default {
  data(){
    return{
   defaultImg:require('@/assets/images/courseMr.png')
    }
  },
  props:{
       data:{
      type:Object,
      default:()=>{}

    },
  },
  components: {},
  computed: {
    
  },
  mounted(){
    
  },
  methods:{
   
  },
};
</script>
<style scoped lang="less">
/* pages/myOrder/myOrder.wxss */

 .orderImg {
  width: 110px;
  height: 84px;
  border-radius: 3px;
  overflow: hidden;
}

.orderBox {
  border-top: 1px solid #B5B5B5;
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
  font-size:15px;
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
  padding: 10px 0 15px;
}
.order-price-color {
  font-size:16px;
font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
  color: #FE3E23;
  text-align: right;
}
</style>