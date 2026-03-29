
<template>
    <div class="wrap">
     <div style="background-color: #fff;padding-bottom:10px;">
         <van-list
        v-model="loading"
        :finished="finished"
        finished-text="没有更多了"
        :error.sync="error"
        error-text="请求失败，点击重新加载"
        :immediate-check="false"
        @load="getNoticeList"
        >
       <newMessageModule :messageList="messageList" :className="true"></newMessageModule> 
        </van-list>

</div>

    </div>
</template>

<script>
import newMessageModule from '@/components/newMessageModule'
import {getNoticeList}  from '@/API/school'
export default {
  data(){
    return{
   finished:false,
    loading:false,
    error:false,
    pageNum:1,
    pageSize:20,
    messageList:[]
    }
  },
  components: {
      newMessageModule
  },
  computed: {
    
  },

  mounted(){
   this.getNoticeList()
  },
  methods:{
    
 //获取所有资讯
async getNoticeList(){
  var params = {
	pageSize:this.pageSize,
    pageNum:this.pageNum,
    schoolId:parseInt(this.$route.query.schoolId),
    customerId:this.$store.state.user.userInfo.customerId
  }
  this.loading = true;
   this.error = false;
   const res = await getNoticeList(params)
   
   if(res && res.rsCode=='AAAAAAA'){
     var resList =  res.data.list  //接口返回数据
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
     this.$toast(res.rsMsg||'请求失败');
     this.finished = false;
      this.loading = false;
      this.error = true;
   }
}
 
  },
};
</script>
<style scoped lang="less">
.wrap{
   background-color: #fff;
  height: 100%;
}
</style>