
<template>
  <!--pages/userActive/setPassword/setPassword.wxml-->
  <div style="background-color: #fff; height: 100%;padding-bottom:10px;">
         <van-list
        v-model="loading"
        :finished="finished"
        finished-text="没有更多了"
        :error.sync="error"
        error-text="请求失败，点击重新加载"
        :immediate-check="false"
        @load="getNoticeList"
        >
       <notificationModule :messageList="messageList" :className="true"></notificationModule>
        </van-list>
   
</div>
</template>

<script>
import notificationModule from '@/components/notificationModule'
import {noticeList}  from '@/API/notification'
export default {
  data() {
    return {
     finished:false,
    loading:false,
    error:false,
    pageNum:1,
    pageSize:20,
    messageList:[]
    };
  },
  components: {
   notificationModule
  },
  computed: {},
  mounted() {
      this.getNoticeList()
  },
  methods: {
     //获取所有系统通知
    async getNoticeList(){
    var params = {
        pageSize:this.pageSize,
        pageNum:this.pageNum,
        accId:this.$store.state.user.userInfo.customerId,
        customerId:this.$store.state.user.userInfo.customerId
    }
     this.loading = true;
   this.error = false;
    const res = await noticeList(params)
   
    if(res && res.rsCode=='AAAAAAA'){
        var resList =  res.data.list  //接口返回数据
        resList.forEach(item=>{
          var startDate = item.startDate
          if( startDate&& startDate.length==8){
            var year = startDate.substring(0,4)
            var mounth =  startDate.substring(4,6)
            var day =  startDate.substring(6,8)
            item.startDate = `${year}-${mounth}-${day}`
          }
        })
        var dataList = this.messageList // 此时的data数据
        var endList = []
        var finished = false
        if(this.pageNum == 1){
        endList = resList
        }else{
        endList = dataList.concat(resList)
        }
        if(resList.length < this.pageSize){
        finished = true
        }
        this.messageList=endList
        this.pageNum++
      this.finished=finished
      this.loading=false
      this.error = false;
    }else{
       this.finished = false;
      this.loading = false;
      this.error = true;
    }
    },
  }
};
</script>
<style scoped lang="less">

</style>