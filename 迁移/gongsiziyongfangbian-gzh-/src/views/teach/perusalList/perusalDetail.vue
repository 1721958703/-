<template>
<div class="box">
  <div class="courseTitle">
    <div class="name1">{{list.courseTypeValue}}</div>
    <div class="name2">{{list.courseName}}</div>
  </div>
  <div class="titleBox">
      <div class="verticalLine"></div>
      <div class="title">{{list.courseLessonName}}</div>
    </div>
    <div class="workBox">
    <!-- 题目名称 -->
      <div class="work">
        <div class="topicBox">
          <div class="dot"></div>
          <span class="courseName">题目名称</span>
        </div>
        <div class="question text">
        {{list.workTopicName}}
        </div>
      </div>
      <!-- 学员作答 -->
      <div class="work" style="margin-bottom:0;">
        <div class="topicBox">
          <div class="dot"></div>
          <span class="courseName">学员作答</span>
        </div>
        <div class="answer text">
       {{list.answer}}
        </div>
        <div class="user">
         <div class="name">{{list.studentName}}</div>
         <div class="date">{{list.createTime}}</div>
        </div>
      </div>
    </div>
    <!-- 教师批阅 已批阅 -->
     <div class="work" style="padding:0 16px;margin-bottom:0;" v-if="checkFalge==1">
        <div class="topicBox">
          <div class="dot"></div>
          <span class="courseName">教师批阅</span>
        </div>
        <div class="result">批阅结果：<span class="resultText">{{list.resultFlagValue}}</span></div>
        <div class="estimate">{{list.result}}</div>
        <div class="user">
         <div class="name">{{list.teacherName}}</div>
         <div class="date">{{list.updateTime}}</div>
        </div>
      </div>
      <!-- 教师批阅 待批阅 -->
     <div class="work" style="margin-bottom:0;padding:11px 16px 46px;" v-if="checkFalge==0">
        <span style="color:#5B6066;font-size:16px;line-height:16px;display:block;width:100%;">请批阅：</span>
        <van-radio-group v-model="radio">
          <van-radio icon-size="20px" name="0" checked-color="#B52AF1" label-class="labelClass" class="customClass">正确</van-radio>
          <van-radio icon-size="20px" name="1" checked-color="#B52AF1" label-class="labelClass" class="customClass">错误</van-radio>
        </van-radio-group>
        <!-- 教师评论 -->
          <van-field
            v-model="message"
            type="textarea"
            placeholder="写点评语吧"
            placeholder-style="color:#B5B5B5;font-size:14px;"
            custom-style="padding:0; color:#5B6066;font-size:14px;margin-top:16px;"
            maxlength="500"
            :show-word-limit="true"
            :autosize="autosize"
            :border="false"
            :show-confirm-bar="false"
            use-button-slot
          >
          <van-button slot="button" size="small" type="primary" @click="updateCheckCourse">批阅</van-button>
          </van-field>
      </div>
</div>
</template>
<script>
import {getCheckCourseById,updateCheckCourse}  from '@/API/myTeach'
export default {

    data(){
        return{
            state:1,
            radio:'0',
            message:'', 
            list:[],
            autosize: { maxHeight: 50, minHeight: 30 },
            courseLessonId:'',
            courseId:'',
            checkFalge:'',
            workTopicId:'',
            workTopicType:'',
            studentWorkAnswerId:''
        }
    },
    components: {
     
  },
  computed: {},
  mounted(){
       this.workTopicId=this.$route.query.workTopicId
       this.workTopicType=this.$route.query.workTopicType
       this.courseLessonId=this.$route.query.courseLessonId
       this.courseId=this.$route.query.courseId
       this.studentWorkAnswerId=this.$route.query.studentWorkAnswerId
       this.checkFalge=this.$route.query.checkFalge
       this.getCheckCourseById()
  },
  methods:{
       getCheckCourseById(){
        var params = {
        courseLessonId:this.courseLessonId,
        courseId:this.courseId,
        checkFalge:this.checkFalge,
        workTopicType:this.workTopicType,
        workTopicId:this.workTopicId,
        studentWorkAnswerId:this.studentWorkAnswerId,
        customerId:this.$store.state.user.userInfo.customerId
        }
         const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
        });
        getCheckCourseById(params).then(res=>{
        toast.clear()
        if(res && res.rsCode=='AAAAAAA'){
            this.list=res.data
        }else{
           this.$toast(res.rsMsg||'请求失败');
        }
        })
    },
    //提交批阅
    updateCheckCourse(){
        var params = {
        teacherId:this.$store.state.user.userInfo.studentId,
        resultFlag:this.radio,
        studentWorkAnswerId:this.studentWorkAnswerId,
        result:this.message,
        customerId:this.$store.state.user.userInfo.customerId
        }
       const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
        updateCheckCourse(params).then(res=>{
         toast.clear()
        if(res && res.rsCode=='AAAAAAA'){
            this.$toast('提交成功');
            this.$router.go(-1)
        }else{
            this.$toast(res.rsMsg||'请求失败');
        }
        })
    },
  }
}
</script>
<style scoped lang="less">
.box{
    background: #fff;
    height: 100%;
}
.courseTitle{
  min-height: 20px;
  padding: 15px 16px;
  background-color: #fff;
  border-top: 1px solid #F2F2F2;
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
.titleBox{
  background-color: #fff;
  padding: 0 16px;
}
.title{
  color: #20242A;
  font-size: 15px;
  font-weight:500;
  line-height: 48px;  
}
.verticalLine{
  float: left;
  height: 12px;
  width: 4px;
  background-color: #8c10c1;
  margin: 18px 8px 0 0;
}
.workBox{
  padding: 16px;
  background-color: #F4F5F7;

}
.work{
  border-radius:3px;
  background-color: #fff;
  margin-bottom: 12px;
}
.topicBox{
  width: 100%;
  height:40px;
  padding:0 12px;
}
.topicBox .dot{
  width:6px;
  height: 6px;
  border-radius: 50%;
  background-color: #B52AF1;
  float: left;
  margin: 17px 5px 17px 0;
}
.topicBox .courseName{
  color: #5B6066;
  font-size:16px;
  line-height: 40px;
  float: left;
  
}
.text{
  padding: 0 4px 16px 24px;
  color: #20242A;
  font-size:15px;
  line-height: 20px;
  word-break: break-all;
}
.user{
  min-height: 20px;
  padding: 10px 16px 10px 24px;
  border-top:1px solid #F4F5F7;
}
.user .name{
  color: #FF7226;
  font-size:15px;
  line-height: 20px;
  margin-right: 12px;
  display: inline-block;
}
 .user .date{
  color: #B5B5B5;
  font-size:12px;
  line-height: 20px;
  display: inline-block;
}
.result{
  padding: 0 4px 10px 24px;
  color: #20242A;
  font-size: 15px;
  line-height: 15px;
}
.result .resultText{
  color: #6DD400;
  font-size: 15px;
  line-height: 15px;
}
.estimate{
  color: #20242A;
  font-size: 15px;
  line-height: 20px;
  padding: 0 4px 16px 24px;
  word-break: break-all;
}
.box /deep/.van-radio__label{
  color: #5B6066;
  font-size: 16px;
  margin-right: 30px;
  display: inline-block;
}
.box .customClass{
    margin-top:16px;
  display: inline-block;
}
.box .van-field{
  margin-top:16px!important;
  padding: 0!important;
}
.box /deep/.van-radio__icon{
  display: inline-block;
}
.box /deep/.van-field__control{
  min-height:30px;
  background-color: #F7F7F7;
  padding:7px 5px;
  width: 80%;
line-height: 20px;
}
.box .van-button--small{
  border-radius:3px;
}
</style>