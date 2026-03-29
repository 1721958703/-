<template>
<div class="notificationDetail">
   <!-- <view class="title">{{infoSubject}}</view> -->
   <div class="content" v-html="content">
  
  </div>
</div>
</template>
<script>
import {
  getDataById
} from '@/API/home'
export default {
    name:'classNoticeDetail',

    data(){
        return{
            content:''
        }
    },
    components: {
     
  },
  computed: {},
  mounted(){
      this.getDataById()
  },
  methods:{
      async getDataById(){
        var params = {
        "id":this.$route.query.id,
        "customerId":this.$store.state.user.userInfo.customerId
        }
        const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
        const res = await getDataById(params)
        toast.clear()
        if(res && res.rsCode=='AAAAAAA'){
            var text =res.data.content
            this.content=text
        }else{
        this.$toast(res.rsMsg||'请求失败');
        }
    },
  }
}
</script>
<style scoped lang="less">
.notificationDetail {
  position: absolute;
    width: 100%;
    height: 100%;
  background-color: #fff;
}
.notificationDetail .title{
  min-height: 30px;
  width: 80%;
  margin:22px auto 6px;
  color: #222222;
  font-size:16px;
  font-family:PingFangSC-Medium,PingFang SC;
  font-weight: 500;
  line-height: 30px;
  text-align: center;
}
.notificationDetail .content{
  margin:16px;
  font-size: 14px;
  color: #222222;
  line-height: 20px;
}
.content /deep/ *{
    padding: 0;
    margin: 0;
}
.content /deep/ img{
  max-width: 100% !important;
  height: auto !important;
  display: block;
  margin: 0 auto;
}
.content /deep/ video{
  display: block;
  margin: 0 auto !important;
  max-width: 100% !important;
  height: auto !important;
}
</style>