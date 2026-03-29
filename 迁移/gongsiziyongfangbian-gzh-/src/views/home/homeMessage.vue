<template>
<div>
  <div class="messageBox" @click="goNotification" v-for="(item,$index) in messageList" :key="$index" v-if="messageList.length>0">
  
    <van-image fit="cover" width="40" height="20" class="img" :src="require('@/assets/images/home_tongzhi.png')"/>
    <div class="message">{{item.infoSubject}}</div>
    <van-icon name="arrow" size="16px" color="#A9A9A9" style="margin:14px 12px 12px 5px;float:right;" />
      <div class="date">{{item.startDate}}</div>
  </div>
  </div>
</template>
<script>
import {
  noticeList
} from '@/API/notification'
export default {

    data(){
        return{
          messageList:[]
        }
    },
    components: {
     
  },
  computed: {},
  activated(){
    this.getNoticeList()
  },
  mounted(){
    this.getNoticeList()
  },
  methods:{
    goNotification(){
      this.$router.push({
            name:"notification"
        }) 
     
    },
     //获取所有系统通知
    async getNoticeList(){
      var params = {
        pageSize:1,
        pageNum:1,
        accId:this.$store.state.user.userInfo.customerId,
        customerId:this.$store.state.user.userInfo.customerId
      }
      const res = await noticeList(params)
      
      if(res && res.rsCode=='AAAAAAA'){
          var resList = res.data.list
          resList.forEach(item=>{
          var startDate = item.startDate
          if( startDate&& startDate.length==8){
            var year = startDate.substring(0,4)
            var mounth =  startDate.substring(4,6)
            var day =  startDate.substring(6,8)
            item.startDate = `${year}-${mounth}-${day}`
          }
        })
        this.messageList=resList
      }else{
       this.$toast(res.rsMsg||'请求失败');
      }
    },
  }
}
</script>
<style scoped lang="less">
.messageBox {
  height: 44px;
  background-color: #fff;
  margin:12px 16px;   
  border-radius: 3px;
}
.messageBox .img{
  float: left;
  margin:10px 12px 10px 10px ;
}
.messageBox .message {
  width: 40%;
  font-size:12px;
font-family:PingFangSC-Regular,PingFang SC;
color:rgba(8,8,8,1);
  line-height: 44px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  float: left;
}

.messageBox .date {
  float: right;
  font-size:10px;
font-family:PingFangSC-Regular,PingFang SC;
  line-height: 44px;
  color: #8F8F8F;
}
</style>