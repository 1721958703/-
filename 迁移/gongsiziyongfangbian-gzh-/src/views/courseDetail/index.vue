
<template>
  <div class="courseDetailBox">
<!-- 购买前 -->
<beforeBuy v-if="infoList.isBuyByStudent==0" :infoList="infoList" :schoolId="schoolId" :courseId="courseId"></beforeBuy>
<!-- 购买后 -->
<afterBuy v-if="infoList.isBuyByStudent==1" ref="after" :infoList="infoList" :courseId="courseId" :schoolId="schoolId" :courseLessonId="courseLessonId" :courseLessonName="courseLessonName" :chapterId="chapterId" :active="active" :resolution="resolution"></afterBuy>
</div>
</template>

<script>
import beforeBuy from "./beforeBuy";
import afterBuy from "./afterBuy";
import {getInfo}  from '@/API/courseDetail'
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
export default {
  data() {
    return {
     courseId:'',
     infoList:[],
     schoolId:'',
     courseLessonId:'',
     chapterId:'',
     active:'0',
     resolution:'',
     courseLessonName:''
    };
  },
  components: {
   beforeBuy,
   afterBuy
  },
  computed: {},
  mounted() {
      this.courseId=this.$route.query.courseId
      this.schoolId=this.$route.query.schoolId
      this.courseLessonId=this.$route.query.courseLessonId
      this.chapterId=this.$route.query.chapterId
      this.resolution=this.$route.query.resolution||0
      this.courseLessonName=this.$route.query.courseLessonName

      this.$nextTick(()=>{
       this.active=this.$route.query.active||0
      })

      this.getInfo()
  },
  methods: {
   //获取课程基本信息
    async getInfo(){
    var params = {
        "courseId":this.courseId,
        "schoolId":this.schoolId,
        "studentId":this.$store.state.user.userInfo.studentId,
        "customerId":this.$store.state.user.userInfo.customerId
    }
        var rand = getUUID()
    var newParams = getEncryptData(params, rand)
    const res = await getInfo(newParams)
    //console.log(res)
    if(res && res.rsCode=='AAAAAAA'){
      var resData = getSimpDecryptData(res.data)
        this.infoList=resData
    }else{
       this.$toast(res.rsMsg||'请求失败');
    }
    },
  }
};
</script>
<style scoped lang="less">

</style>