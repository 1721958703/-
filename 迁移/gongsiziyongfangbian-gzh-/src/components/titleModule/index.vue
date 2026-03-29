
<template>
    <div class="wrap">
<div class="box">
  <van-cell :value="more" :value-class="[valueClass?'valueClass' :'']" class="cellClass" :border="border" :to="to">
    <div slot="title">
      <div class="verticalLine" v-if="showVertical"></div>
      <div class="title">{{name}}</div>
    </div>
    <div v-if="isLink" slot="right-icon">
      <van-image width="12" height="15" class="img" fit="contain" :src="require('@/assets/images/jiantou.png')"/>
    </div>
  </van-cell>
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
      more:{ 
      type:String,
      default:''
    },
    to:{ 
      type:String,
      default:''
    },
    isLink:{ 
      type:Boolean,
      default:true
    },
    showVertical:{ 
      type:Boolean,
      default:false
    },
    name:{ 
      type:String,
      default:''
    },
    border:{ 
      type:Boolean,
      default:false
    },
     valueClass:{ 
      type:Boolean,
      default:true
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
/* pages/titleModule/titleModule.wxss */
.box .cellClass{
  // margin: 15px 0 0 0;
  // border-radius: 10px 10px 0 0;
  padding: 0 12px;
}
.box .van-cell{
  height: 26px;
   line-height: 26px;
}
.valueClass{
  color: #ec5809;
}
.box .verticalLine{
  float: left;
  height: 20px;
  width: 5px;
  background-color: #B52AF1;
  margin-right: 10px;
}
.box .title{
  color: #20242A;
  font-size:18px;
font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
  width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap; 
}
.box .img {
margin: 5px 0 0 5px;
}

</style>