<template>
	<div class="nav" @click="goQrCode">
		<van-image fit="cover" width="32" height="32" class="img" :src="navItem.pictureUrl"/>
    <!-- 付款码 -->
		<span class="name">{{navItem.functionName}}</span> 
	</div>
</template>
<script>
export default {

    data(){
        return{
            pictureUrl : require('@/assets/images/home_pay.png')
        }
    },
    components: {
     
  },
   props:{
    item:{
      default:()=>{
        return {}
      }
    }
  },
  computed: {
    navItem(){
      var defaultNav = {
          functionName :this.item.functionName,
          pictureUrl:this.pictureUrl 
        }
        if(this.item.pictureUrl){
          // defaultNav.pictureUrl = this.item.pictureUrl
        }
        return defaultNav
    },
  },
  mounted(){},
  methods:{
       goQrCode(){
           this.$router.push({
            name:"packageHome/qrcode"
        }) 
     
    }
  }
}
</script>
<style scoped lang="less">
.nav{
  width: 25%;
  float: left;
}
.nav .img{
  display: block;
  margin:0 auto;
}
.nav .name{
  font-size:14px;
font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
color:rgba(255,255,255,1);
line-height:14px;
display: block;
text-align: center;
margin-top: 11px;
}
</style>