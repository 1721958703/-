<template>
<div class="ab-wrap">
  <div class="line"></div>
  <van-collapse accordion v-model="activeName" v-for="(item,index) in courseCatalogList" :key="index" @change="onChange(item.courseId,item.schoolId)">
    <van-collapse-item :name="index">
        <template #title><div class="verticalLine"></div>{{item.courseName}}</template>
       <div v-for="courseitem in lessonList" :key='courseitem.courseLessonId' class="courseBox active" @click="goHomeWorkDetail(courseitem.courseLessonId,item.courseId,item.schoolId,courseitem.courseLessonName)">
       <span class="courseName">{{courseitem.courseLessonName}} 「{{courseitem.minutes}}分{{courseitem.seconds}}秒」</span>
     </div>
    </van-collapse-item>
  </van-collapse>
</div>
</template>
<script>
import {getCourseLessonForWorkAnswerList,getMyAnswerCourseList}  from '@/API/myStudy'
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
export default {
    data(){
        return{
            courseCatalogList:[],
            activeName: '',
            courseId:'',
            schoolId:'',
            lessonList:[]
        }
    },
    components: {
     
  },
  computed: {},
  mounted(){
       this.getMyAnswerCourseList()
  },
  methods:{
      onChange(courseId,schoolId) {
            this.courseId=courseId,
            this.schoolId=schoolId
            this.getCourseLessonForWorkAnswerList()
        },
        //我的作业列表 课程
  getMyAnswerCourseList(){
    var params = {
      "studentId":this.$store.state.user.userInfo.studentId,
      "customerId":this.$store.state.user.userInfo.customerId
    }
    const toast = this.$toast.loading({
    duration: 0, // 持续展示 toast
    forbidClick: true,
    message: '加载中',
    });
        var rand = getUUID()
    var newParams = getEncryptData(params, rand)
    getMyAnswerCourseList(newParams).then(res=>{
       toast.clear();
    if(res && res.rsCode=='AAAAAAA'){
        var resData = getSimpDecryptData(res.data)
        this.courseCatalogList=resData.list
    }else{
     this.$toast(data.rsMsg||'请求失败');
    }
  })
  },
  
  getCourseLessonForWorkAnswerList(){
    var params = {
      "schoolId":this.schoolId,
      "courseId":this.courseId,
      "studentId":this.$store.state.user.userInfo.studentId,
      "customerId":this.$store.state.user.userInfo.customerId
    }
    getCourseLessonForWorkAnswerList(params).then(res=>{
  //  console.log(res)
    if(res && res.rsCode=='AAAAAAA'){
        this.lessonList=res.data.list
    }else{
     this.$toast(data.rsMsg||'请求失败');
    }
  })
  },
  goHomeWorkDetail(courseLessonId,courseId,schoolId,courseLessonName){
      this.$router.push({
            name:"learn/myHomeWork/homeWorkDetail",
        　　query:{
            courseId: courseId,
            courseLessonId:courseLessonId,
            schoolId:schoolId,
            courseLessonName:courseLessonName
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
  display: flex;
  padding: 10px 16px;
  line-height: 20px;
}
.courseBox .courseName{
  flex: 1;
  padding-left: 4px;
  word-break: break-all;
}
.active:active{
  background-color: #f4f5f9;
}
.ab-wrap /deep/.van-collapse-item__content{
  padding:0;
}
.ab-wrap /deep/.van-cell__title{
    word-break: break-all;
 }
</style>