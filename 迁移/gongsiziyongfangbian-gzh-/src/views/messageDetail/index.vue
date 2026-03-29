
<template>
    
     <div class="messageDetailBox"> 
  <div class="title">{{noticeTitle}}</div>
  <div class="userBox">
    <img class="userImg" :src="require('@/assets/images/mybg.png')"/>
    <div class="userName">
    <div>
     <span class="name">{{updateUser}}</span>
      <!-- <image class="img" src="../../images/mysc.png"></image> -->
    </div>
      <div class="date">{{updateTime}}</div>
    </div>
  </div>
  <div class="content" v-html="notice"></div>
</div>

</template>

<script>
import {getNoticeDetail}  from '@/API/messageDetail'
export default {
  data(){
    return{
    noticeTitle:'',
    notice:'',
    updateTime:'',
    updateUser:''
    }
  },
  components: {
  },
  computed: {
    
  },

  mounted(){
   this.getNoticeDetail()
  },
  methods:{
    
    async getNoticeDetail(){
    var params = {
      "noticeId":parseInt(this.$route.query.noticeId),
      "schoolId":this.$store.state.user.userInfo.schoolId,
      "customerId":this.$store.state.user.userInfo.customerId
    }
     const res = await getNoticeDetail(params)
     console.log(res)
     if(res && res.rsCode=='AAAAAAA'){
      var text1 =res.data.notice
      text1 = text1.replace(/<\/?(img)[^>]*>/gi, '<img style="max-width:100%;height:auto;float:left;display:block" ')
        this.noticeTitle=res.data.noticeTitle
          this.notice=text1
          this.updateTime=res.data.updateTime
          this.updateUser=res.data.updateUser
     }else{
        this.$toast(res.rsMsg||'请求失败');
     }
  }
 
  },
};
</script>
<style scoped lang="less">
/* pages/messageDetail/messageDetail.wxss */
.messageDetailBox{
  position: absolute;
    width: 100%;
    height: 100%;
  background-color: #fff;
}
.messageDetailBox .title{
  color: #20242A;
  font-size: 21px;
  font-weight: 500;
  font-family:PingFangSC-Medium,PingFang SC;
  margin: 20px 16px 23px;
}
.messageDetailBox .userBox{
  min-height: 60px;
  display: flex;
  align-items: center;
}
.messageDetailBox .userBox .userImg{
  height: 36px;
  width: 36px;
  border-radius: 50%;
  display: block;
  margin:auto 16px;
}
.messageDetailBox .userBox .userName{
  
  flex: 1;
  min-height: 36px;
 
}
.messageDetailBox .userBox .userName .name{
  color: #20242A;
  font-family:PingFangSC-Medium,PingFang SC;
   font-size: 14px;
  line-height: 14px;
  margin: 0 5px 8px 0;
  display: block;
}
.messageDetailBox .userBox .userName .date{
   color: #91959A;
  font-size:12px;
font-family:PingFangSC-Regular,PingFang SC;
  line-height:12px;
}
.messageDetailBox .userBox .userName .img{
  height: 10px;
  width: 30px;
}
.messageDetailBox .content{
  margin:34px 16px 20px 16px;
  color: #20242A;
  font-family:PingFangSC-Regular,PingFang SC;
  font-size: 14px;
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