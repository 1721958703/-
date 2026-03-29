<template>
<div class="ab-wrap">
  <div class="line"></div>
  <van-collapse accordion v-model="activeName" v-for="(item,index) in courseCatalogList" :key="index" @change="onChange(item.courseId,item.schoolId)">
    <van-collapse-item :name="index">
    <template #title><div class="verticalLine"></div>{{item.courseName}}</template>
      <div v-for="courseitem in lessonList" :key='courseitem.courseLessonId' class="courseBox active" @click="listeningTest(courseitem.courseLessonId,item.courseId,item.schoolId,courseitem.chapterId)">
    
        <span class="courseName">{{courseitem.courseLessonName}} 「{{courseitem.lastLearnTime}}」</span>
    
        <div>
          <div class="yixue" v-if="courseitem.learnRecordState==2">
            <van-icon name="stop-circle-o" size="12px" color="#D4D4D4"/>
            <span class="span">已学习</span>
          </div>
          <div class="zhengxue" v-if="courseitem.learnRecordState==1">
            <van-icon name="stop-circle-o" size="12px" color="#B52AF1"/>
            <span class="span">正在学习</span>
          </div>
          <div class="weixue" v-if="courseitem.learnRecordState==0">
            <van-icon name="circle" size="12px" color="#D4D4D4"/>
            <span class="span">未学习</span>
          </div>
      </div>
      </div>
    
    </van-collapse-item>
  </van-collapse>
</div>
</template>
<script>
import {getCourseTaskList,getCourseLessonTaskList}  from '@/API/myStudy'
export default {
    data(){
        return{
            activeName: '',
            courseId:'',
            schoolId:'',
            courseCatalogList:[],
            lessonList:[]
        }
    },
    components: {
     
  },
  computed: {},
  mounted(){
      this.getCourseTaskList()
  },
  methods:{
      onChange(courseId,schoolId) {
            this.courseId=courseId,
            this.schoolId=schoolId
            this.getCourseLessonTaskList()
        },
    //获取学习任务列表
    getCourseTaskList(){
    var params = {
        "studentId":this.$store.state.user.userInfo.studentId,
        "customerId":this.$store.state.user.userInfo.customerId
    }
   const toast = this.$toast.loading({
    duration: 0, // 持续展示 toast
    forbidClick: true,
    message: '加载中',
    });
    getCourseTaskList(params).then(res=>{
        toast.clear();
        if(res && res.rsCode=='AAAAAAA'){
            this.courseCatalogList=res.data.list
        
        }else{
        this.$toast(data.rsMsg||'请求失败');
        }
        })
    },

    getCourseLessonTaskList(){
    var params = {
        "schoolId":this.schoolId,
        "courseId":this.courseId,
        "studentId":this.$store.state.user.userInfo.studentId,
        "customerId":this.$store.state.user.userInfo.customerId
    }
    getCourseLessonTaskList(params).then(res=>{
        //  console.log(res)
        if(res && res.rsCode=='AAAAAAA'){
            this.lessonList=res.data.list
        }else{
            this.$toast(data.rsMsg||'请求失败');
        }
        })
    },
    listeningTest(courseLessonId,courseId,schoolId,chapterId){
        this.$router.push({
            name:"courseDetail",
        　　query:{
            courseId: courseId,
            courseLessonId:courseLessonId,
            schoolId:schoolId,
            chapterId:chapterId
        }
        }) 
        
    },
  }
}
</script>
<style scoped lang="less">
.ab-wrap{
background-color: #fff;
height: 100%;
}
.verticalLine{
  float: left;
  height: 12px;
  width: 4px;
  background-color: #8c10c1;
  margin: 6px 8px 0 0;
}
.courseBox{
  font-size: 14px;
  color: #20242A;
  /* margin:5px 10px; */
  padding: 10px 16px;
  line-height: 20px;
  display: flex;
}
.courseBox .courseName{
  flex: 1;
  padding-left: 4px;
  word-break: break-all;
}
.active:active{
  background-color: #f4f5f9;
}

.yixue .span{
color: #91959A;
margin-left: 8px;
font-size:12px;
}
.zhengxue .span{
  color: #B52AF1;
margin-left: 8px;
font-size:12px;
}
.weixue .span{
  color: #5B6066;
  margin-left: 8px;
  font-size:12px;
  }
 .ab-wrap /deep/.van-collapse-item__content{
   padding: 0;
 }
 .ab-wrap /deep/.van-cell__title{
    word-break: break-all;
 }
</style>