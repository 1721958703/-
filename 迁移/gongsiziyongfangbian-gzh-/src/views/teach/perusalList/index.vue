<template>
<div class="box">
<van-tabs sticky swipe-threshold='4' color="#B52AF1" title-active-color="#B52AF1" title-inactive-color="#91959A" line-width="60" @click="onClick">
  <van-tab title="待批阅"></van-tab>
  <van-tab title="已批阅"></van-tab>
</van-tabs>
<van-list
    v-model="loading"
    :finished="finished"
    finished-text="没有更多了"
    :error.sync="error"
    error-text="请求失败，点击重新加载"
    :immediate-check="false"
    @load="getCheckCourseList"
    >
    <div v-for="item in classmatesList" :key="item.courseId">
        <div class="courseTitle">
            <div class="name1">{{item.courseName}}</div>
            <div class="name2">{{item.courseTypeValue}}</div>
        </div>
        <perusalModule v-for="courseitem in item.lessInfo" :key="courseitem.courseLessonId" :courseitem="courseitem" :courseId="item.courseId" :checkFalge="checkFalge"/>
    </div>
</van-list>
</div>
</template>
<script>
import perusalModule from './perusalModule'
import {getCheckCourseList}  from '@/API/myTeach'
export default {

    data(){
        return{
             classmatesList:[],
            checkFalge:0,
            finished:false,
            loading:false,
            error:false,
            pageSize:10,
            pageNum:1,
        }
    },
    components: {
     perusalModule
  },
  computed: {},
  mounted(){
      this.getCheckCourseList()
  },
  methods:{
      onClick(name, title) {
        this.checkFalge=name
        this.pageNum=1
        this.getCheckCourseList()
    },
    getCheckCourseList(){
    var params = {
      pageSize:this.pageSize,
      pageNum:this.pageNum,
      teacherId:this.$store.state.user.userInfo.studentId,
      schoolId:this.$store.state.user.userInfo.schoolId,
      checkFalge:this.checkFalge,
      customerId:this.$store.state.user.userInfo.customerId
    }
    this.loading = true;
    this.error = false;
    getCheckCourseList(params).then(res=>{
      if(res && res.rsCode=='AAAAAAA'){
        var resList =  res.data.list  //接口返回数据
        var dataList = this.classmatesList // 此时的data数据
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
        this.classmatesList=endList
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
  },
  }
}
</script>
<style scoped lang="less">
.box{
  padding-bottom:16px;
}

.box .tabClass{
color: #91959A;
font-size:15px;
}
.box .tabActiveClass{
  color: #B52AF1;
  font-size:15px;
}
.courseTitle{
  min-height: 20px;
  padding: 13px 16px;
  background-color: #fff;
  border-bottom: 1px solid #F2F2F2;
}
.courseTitle .name1{
  height: 20px;
  padding: 0 8px;
  line-height: 20px;
  color: #fff;
  background-color:#478FFF;
  border-radius:3px;
  font-size:12px;
  display: inline-block;
}
.courseTitle .name2{
color: #20242A;
font-size:17px;
display: inline-block;
line-height: 22px;
margin-left:12px;
}
</style>