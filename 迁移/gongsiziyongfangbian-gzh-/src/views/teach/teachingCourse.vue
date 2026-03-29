<template>
<div class="box">
<div style="height:10px;width:100%;background-color:#F4F5F7;"></div>
<div style="background-color: #fff;padding-top:10px;">
      <!-- 搜索后列表 -->
  <van-list
    v-model="loading"
    :finished="finished"
    finished-text="没有更多了"
    :error.sync="error"
    error-text="请求失败，点击重新加载"
    :immediate-check="false"
    @load="getTeacherCourseList"
    >
    <courseModuleTwo v-for="item in courseList" :key='item.courseId' :item='item'></courseModuleTwo>
    </van-list>
</div>
</div>
</template>
<script>
import courseModuleTwo from '@/components/courseModuleTwo'
import {getTeacherCourseList}  from '@/API/myTeach'
export default {
    data(){
        return{
            finished:false,
            loading:false,
            error:false,
            pageNum:1,
            pageSize:10,
            courseList:[]
        }
    },
    components: {
     courseModuleTwo
  },
  computed: {},
  mounted(){
      this.getTeacherCourseList()
  },
  methods:{
//获取在教课程
getTeacherCourseList(){
  var params = {
	pageSize:this.pageSize,
    pageNum:this.pageNum,
    schoolId:this.$store.state.user.userInfo.schoolId,
    teacherId:this.$store.state.user.userInfo.studentId,
    courseFalge:1,
    customerId:this.$store.state.user.userInfo.customerId
  }
  this.loading = true;
   this.error = false;
  getTeacherCourseList(params).then(res=>{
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
    })
  }
}
}
</script>
<style scoped lang="less">
.box{
    background-color: #fff;
  height: 100%;
}
</style>