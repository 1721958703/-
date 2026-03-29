

<template>
    <div :class="{'fee-item-wrap':true ,'hasFee':data.status=='2'}" @click="goInfo" >
  <div class="left">
     <div class="top-wrap">
        <div class="title">
         {{data.title}}
        </div>
        <div class="type-primary">
           {{data.typeName}}
        </div>
     </div>
     <div class="money-wrap">
       <div class="money">
        <priceFormate :value='data.amount' />
       </div>
      <div class="date">
       {{data.creTime}}
      </div>
     </div>
  </div>
  <div class="right">
    <van-icon style="opacity:0.7" name="arrow" />
  </div>
</div>
</template>

<script>

export default {
  data(){
    return{
   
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
    goInfo(){
        this.$router.push({
            name:'feesManager/feeInfo',
            query:{
                id:this.data.id ,
                status:this.data.status
            }
        })
    //    wx.navigateTo({
    //      url: '../feeInfo/index?id='+ this.data.data.id + '&status='+this.data.data.status
    //    })
    },
  },
};
</script>
<style scoped lang="less">
/* pages/feesManager/components/item.wxss */
.fee-item-wrap{
  background: #fff;
  border-radius: 3px;
  display: flex;
  box-sizing: border-box;
  min-height: 76px;
  padding: 16px 16px 15px 12px;
}
.left{
  flex: 1;

}
.right{
  width: 20px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.top-wrap{
  display: flex;
  align-items: center;
}
.title{
  font-size: 16px;
  margin-right: 12px;
  max-width: 150px;
  color: #20242A;
}
.type-primary{
  background-color:#B52AF1;
  color: #fff;
 font-size:10px;
font-family:PingFangSC-Regular,PingFang SC;
  display: inline-block;
  padding: 0px 12px;
  border-radius: 3px;
  box-sizing: border-box;
  height: 16px;
  line-height: 16px;
}
.money-wrap{
  margin-top: 12px;
  display: flex;
height: 16px;
}
.money{
  color: #FE3E23;
  font-size: 16px;
  line-height: 16px;
}
.date{
  font-size: 12px;
  color: #91959A;
  margin-left: 12px;
  line-height: 16px;
}

.hasFee .title{
  color: #91959A;
}
.hasFee .money{
  color: #91959A;
}
.hasFee .type-primary{
  background-color:#C3C3C3;
}
.hasFee .date{
  color: #91959A;
}

</style>