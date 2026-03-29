<template>
<div class="box">
  <!-- <text class="courseName">语文</text> -->
  <div class="messageBox" v-for="item in list" :key="item.workTopicType" v-if="list.length!=0" @click="toDetail(item.workTopicId,item.studentWorkAnswerId,item.workTopicType)">
    <van-image fit="cover" width="15" height="15" class="img" :src="require('@/assets/images/homeIcon.png')"/>
    <div class="message">{{item.workTopicName}}</div>
    <van-icon name="arrow" size="16px" color="#A9A9A9" style="margin:14px 0 12px 5px;float:right;" />
      
  </div>
  <div v-if="list.length==0" style="text-align:center;color:#20242A;margin-top:100px;">暂无数据</div>
</div>
</template>
<script>
import {geStuLessonWorkById}  from '@/API/myTeach'
export default {

    data(){
        return{
            list:[],
            studentId:'',
            schoolId:'',
            courseLessonId:'',
            courseId:'',
            checkFalge:''
        }
    },
    components: {
     
  },
  computed: {},
  mounted(){
      this.studentId=this.$route.query.studentId
      this.schoolId=this.$route.query.schoolId
      this.courseLessonId=this.$route.query.courseLessonId
      this.courseId=this.$route.query.courseId
      this.checkFalge=this.$route.query.checkFalge
      this.geStuLessonWorkById()
  },
  methods:{
      //教师作业批阅 人/课时下面的作答题目
  geStuLessonWorkById(){
    var params = {
      teacherId:this.$store.state.user.userInfo.studentId,
      studentId:this.studentId,
      schoolId:this.schoolId,
      courseLessonId:this.courseLessonId,
      courseId:this.courseId,
      checkFalge:this.checkFalge,
      customerId:this.$store.state.user.userInfo.customerId
    }
   const toast = this.$toast.loading({
    duration: 0, // 持续展示 toast
    forbidClick: true,
    message: '加载中',
    });
    geStuLessonWorkById(params).then(res=>{
      toast.clear()
      if(res && res.rsCode=='AAAAAAA'){
          this.list=res.data.list
      }else{
       this.$toast(res.rsMsg||'请求失败');
      }
    })
  },
  toDetail(workTopicId,studentWorkAnswerId,workTopicType){
      this.$router.push({
        name:"teach/perusalList/perusalDetail",
    　　query:{
        courseId: this.courseId,
        workTopicId:workTopicId,
        studentWorkAnswerId:studentWorkAnswerId,
        workTopicType:workTopicType,
        courseLessonId:this.courseLessonId,
        checkFalge:this.checkFalge
      }
    }) 
  },
  }
}
</script>
<style scoped lang="less">
.courseName{
  color: #5B6066;
  font-size:12px;
  line-height: 24px;
  margin:0 16px;
}
.messageBox {
  height: 44px;
  background-color: #fff;
  padding:0 16px;   
}
.messageBox .img{
  float: left;
  margin:15px 12px 0 0 ;
}
.messageBox .message {
  width: 80%;
  font-size:16px;   
color:#20242A;
  line-height: 44px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  float: left;
}

.messageBox .date {
  float: right;
  font-size:12px;
font-family:PingFangSC-Regular,PingFang SC;
  line-height: 44px;
  color: #5B6066;
}
</style>