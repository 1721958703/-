<template>
<div class="nav" @click="scan">
		<van-image fit="cover" width="32" height="32" class="img" :src="navItem.pictureUrl"/>
    <!-- 扫一扫 -->
		<span class="name">{{navItem.functionName}}</span>
	</div>
</template>
<script>
export default {
    data(){
        return{
            pictureUrl : require('@/assets/images/home_scan.png')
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
          pictureUrl: this.pictureUrl 
        }
        if(this.item.pictureUrl){
          // defaultNav.pictureUrl = this.item.pictureUrl
        }
        return defaultNav
    },
  },
  mounted(){},
  methods:{
       scan(){
          this.$toast('暂未开放');
    //     wx.scanCode({
    //       onlyFromCamera:true,
    //       success (res) {
    //         var result = res.result;
    //         var encodeRes = encodeURIComponent(result)
    //         wx.navigateTo({
    //           url: '/packageHome/pages/scan/index?qrcode=' + encodeRes,
    //         })
    //       }  
    //   })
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