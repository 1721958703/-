<template>
	<div class="page-section page-section-spacing swiper">
        <van-swipe indicator-dots="true" autoplay="false" interval="5000" duration="500" indicator-color="rgba(255, 255, 255, .3)" indicator-active-color="#fff" class="imgswiper">
          
            <van-swipe-item v-for="(item,index) in adpicList" :key="index">  
              <van-image fit="cover" width="100%" height="90" class="img" :src="item.pictureUrl" >
                 <template v-slot:loading>
                  <van-loading type="spinner" size="20" />
                </template>
               </van-image>
            </van-swipe-item>
          
        </van-swipe>
      </div>
</template>
<script>
import {
  getAppList
} from '@/API/home'
export default {
    data(){
        return{
          adpicList:[]
        }
    },
    components: {
     
  },
  computed: {},
  activated(){
    this.getAppList() 
  },
  mounted(){
    this.getAppList() 
  },
  methods:{
    //获取轮播图图片
    async getAppList(){
     var schoolid = this.$store.state.user.userInfo.schoolId || "0"
      var params = {
        extId :schoolid,
        customerId:this.$store.state.user.userInfo.customerId
      }
      const res = await getAppList(params)
      if(res && res.rsCode=='AAAAAAA'){
        this.adpicList= res.data.list
      }else{
        this.$toast(res.rsMsg||'请求失败');
        
      }
    },
  }
}
</script>
<style scoped lang="less">
.swiper{
  margin:0 16px;
  height: 90px;
  border-radius: 3px;
}
.imgswiper{
  height: 90px;
  border-radius: 3px;
}
</style>