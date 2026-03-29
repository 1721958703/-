<template>
<div class="box">

      <!-- 搜索后列表 -->
  <van-list
    v-model="loading"
    :finished="finished"
    finished-text="没有更多了"
    :error.sync="error"
    error-text="请求失败，点击重新加载"
    :immediate-check="false"
    @load="getMyClassesList"
    >
    <moreGradeMoudule v-for="item in gradeList" :key="item.classId" :item='item'></moreGradeMoudule>
    </van-list>

</div>
</template>
<script>
import moreGradeMoudule from '@/components/moreGradeMoudule'
import {getMyClassesList}  from '@/API/myStudy'
export default {
    data(){
        return{
            finished:false,
            loading:false,
            error:false,
            pageNum:1,
            pageSize:10,
            gradeList:[]
        }
    },
    components: {
     moreGradeMoudule
  },
  computed: {},
  mounted(){
      this.getMyClassesList()
  },
  methods:{
//获取在教课程
getMyClassesList(){
  var params = {
	pageSize:this.pageSize,
    pageNum:this.pageNum,
    schoolId:this.$store.state.user.userInfo.schoolId,
    studentId:this.$store.state.user.userInfo.studentId,
    customerId:this.$store.state.user.userInfo.customerId
  }
  this.loading = true;
   this.error = false;
  getMyClassesList(params).then(res=>{
   if(res && res.rsCode=='AAAAAAA'){
     var resList =  res.data.list  //接口返回数据
     var dataList = this.gradeList // 此时的data数据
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
     this.gradeList=endList
     this.pageNum++
     this.finished=finished
    this.loading = false;
    this.error = false;
   }else{
    this.$toast(res.rsMsg||'请求失败');
    this.finished = false;
    this.loading = false;
    this.error = true;
     }
    })
  }
}
}
</script>
<style scoped lang="less">

</style>