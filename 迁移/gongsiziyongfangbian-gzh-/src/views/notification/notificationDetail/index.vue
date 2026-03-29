
<template>
 <div class="notificationDetail">
   <div class="title">{{infoSubject}}</div>
   <div class="content" v-html="infoText"></div>
</div>
</template>

<script>
import {
  noticeDetail
} from '@/API/notification'
export default {
  data() {
    return {
     infoText:'',
     infoSubject:''
    };
  },
  components: {
   
  },
  computed: {},
  mounted() {
      this.getNoticeDetail()
  },
  methods: {
   
    async getNoticeDetail(){
        var params = {
        "infoId":parseInt(this.$route.query.infoId),
        "customerId":this.$store.state.user.userInfo.customerId
        }
        const res = await noticeDetail(params)
        // console.log(res)
        if(res && res.rsCode=='AAAAAAA'){
        var text =res.data.infoText
        //text = text.replace(/<\/?(img)[^>]*>/gi, '<img style="max-width:100%;height:auto;float:left;display:block;" ')
            this.infoSubject=res.data.infoSubject
            this.infoText=text
        }else{
           this.$toast(res.rsMsg||'请求失败');
        }
    },
  }
};
</script>
<style scoped lang="less">
/* pages/notification/notificationDetail/notificationDetail.wxss */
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
//ren 添加
.content /deep/ img{
  display: block;
  margin: 0 auto !important;
  max-width: 100% !important;
  height: auto !important;
}
.content /deep/ video{
  display: block;
  margin: 0 auto !important;
  max-width: 100% !important;
  height: auto !important;
}
</style>