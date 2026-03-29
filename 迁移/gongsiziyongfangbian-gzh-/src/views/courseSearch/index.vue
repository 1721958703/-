
<template>
  <!--pages/userActive/setPassword/setPassword.wxml-->
  <div style="background-color: #fff;height:100%;padding-top:20px;">
      <van-list
        v-model="loading"
        :finished="finished"
        finished-text="没有更多了"
        :error.sync="error"
        error-text="请求失败，点击重新加载"
        :immediate-check="false"
        @load="getSearchCourseList1"
        >
        <courseModuleTwo v-for="item in courseList" :key='item.courseId' :item='item'></courseModuleTwo>
        </van-list>
  
</div>
</template>

<script>
import courseModuleTwo from '@/components/courseModuleTwo'
import {getSearchCourseList}  from '@/API/found'
export default {
  data() {
    return {
     finished:false,
    loading:false,
    error:false,
    pageNum:1,
    pageSize:10,
    courseName:'',
    courseList:[]
    };
  },
  components: {
   courseModuleTwo
  },
  computed: {},
  mounted() {
      document.title = this.$route.query.searchVal;
      this.getSearchCourseList1()
  },
  methods: {
   
     //获取搜索课程
    async getSearchCourseList1(){
    var params = {
        pageSize:this.pageSize,
        pageNum:this.pageNum,
        courseName:this.$route.query.searchVal,
        schoolId:this.$store.state.user.userInfo.schoolId,
        customerId:this.$store.state.user.userInfo.customerId
    }
     this.loading = true;
      this.error = false;
    const res = await getSearchCourseList(params)
   
   // console.log(res)
    if(res && res.rsCode=='AAAAAAA'){
        var resList =  res.data.list  //接口返回数据
        var dataList = this.courseList // 此时的data数据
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
        this.courseList=endList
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
    },
    
  }
};
</script>
<style scoped lang="less">

</style>