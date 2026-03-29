
<template>
  <!--pages/teacherDetail/teacherDetail.wxml-->
<div class="teacherDetailBox">
<div class="teacherDetail">
  <div class="teacherImg">
    <van-image v-if="sex==0" fit="cover" width="60" height="60" class="img" :src="teacherImage||defaultManImg">
        <template v-slot:loading>
        <van-loading type="spinner" size="20" />
      </template>
    </van-image>
    <van-image v-else fit="cover" width="60" height="60" class="img" :src="teacherImage||defaultWomanImg">
        <template v-slot:loading>
        <van-loading type="spinner" size="20" />
      </template>
    </van-image>
  </div>
  <div class="teacherName">{{teacherName}}</div>
  <div class="biaoqianBox">
    <span class="biaoqian" v-if="teacherYears">{{teacherYears}}年教龄</span>
    <span class="biaoqian" v-if="departmentName">{{departmentName}}</span>
    <span class="biaoqian" v-if="positionName">{{positionName}}</span>
  </div>
  <div class="teacherAuthCode">教师证编号：</div>
  <div class="code">{{teacherAuthCode}}</div>
  <div class="teacherIntr">{{teacherIntr}}</div>
</div>
<div style="height:10px;width:100%;background-color:#F4F5F7;"></div>
  <!-- 所有课程 -->
<div class="com course">
  <div style="padding:0 8px;">
    <titleModule :isLink="false" name="所有课程"></titleModule>
  </div>
  
  <div style="background-color: #fff;padding:16px 4px 0 4px;">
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
</div>

</template>

<script>
import titleModule from '@/components/titleModule'
import courseModuleTwo from '@/components/courseModuleTwo'
import {getInfo,getTeacherCourseList}  from '@/API/teacher'
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
export default {
  data() {
    return {
      defaultWomanImg:require('@/assets/images/teacherWoman.png'),
      defaultManImg:require('@/assets/images/teacherMan.png'),
     finished:false,
    loading:false,
    error:false,
    pageNum:1,
    pageSize:5,
    teacherName:'',
    teacherId:'',
    departmentName:'',
    teacherAuthCode:'',
    teacherImage:'',
    teacherIntr:'',
    teacherYears:'',
    positionName:'',
    sex:'',
    courseList:[]
    };
  },
  components: {
   titleModule,
   courseModuleTwo
  },
  computed: {},
  mounted() {
      document.title = this.$route.query.teacherName;
      this.teacherName=this.$route.query.teacherName;
      this.teacherId=parseInt(this.$route.query.teacherId)
       this.getInfo()
    this.getTeacherCourseList()
  },
  methods: {
   
    //获取教师基本信息
    async getInfo(){
    var params = {
        "teacherId":parseInt(this.$route.query.teacherId),
        "schoolId":parseInt(this.$route.query.schoolId),
        "customerId":this.$store.state.user.userInfo.customerId
    }
        var rand = getUUID()
    var newParams = getEncryptData(params, rand)
    const res = await getInfo(newParams)
    // console.log(res)
    if(res && res.rsCode=='AAAAAAA'){
      var resData = getSimpDecryptData(res.data)
        this.departmentName=resData.departmentName
        this.teacherAuthCode=resData.teacherAuthCode
        this.teacherImage=resData.teacherImage
        this.teacherIntr=resData.teacherIntr
        this.teacherYears=resData.teacherYears
        this.positionName=resData.positionName
        this.sex=resData.sex
    }else{
      this.$toast(res.rsMsg||'请求失败');
    }
    },
    //获取教师课程信息
    async getTeacherCourseList(){
    var params = {
        "teacherId":parseInt(this.$route.query.teacherId),
        "pageSize":this.pageSize,
        "pageNum":this.pageNum,
        "schoolId":this.$store.state.user.userInfo.schoolId,
        "courseFalge":0,
        "customerId":this.$store.state.user.userInfo.customerId
    }
    this.loading = true;
      this.error = false;
    const res = await getTeacherCourseList(params)
   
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
/* pages/teacherDetail/teacherDetail.wxss */
.teacherDetailBox{
   background-color: #fff;
  height: 100%;
}
.teacherDetailBox .teacherDetail{
  background-color:#fff;
  min-height: 100px;
  width: 100%;
  padding-bottom: 15px;
}
.teacherDetailBox .com{
  background-color:#fff;
  padding-top: 10px;
}
.teacherDetailBox .teacherImg{
  background-color:#CB7BE1;
  height: 50px;
  width: 100%;
  position: relative;
}
.teacherDetailBox .teacherImg /deep/.van-image{
  height: 60px;
  width: 60px;
  border-radius: 50%;
  position: absolute;
  top:20px;
  left:15px;
  overflow: hidden;
}
.teacherDetail .teacherName{
  margin: 50px 16px 16px 18px;
  color: #20242A;
  font-size: 18px;
  font-family:PingFangSC-Medium,PingFang SC;
  font-weight: 500;
}
.biaoqianBox{
  margin:0 16px 0 12px;
}
.teacherDetail .biaoqian{
  padding:3px 8px;
  font-size: 10px;
  background-color:rgba(140,16,193,0.1);
  color: #8C10C1;
  border-radius: 8px;
  margin-left: 8px;
}
.teacherDetail .teacherAuthCode{
  margin: 24px 16px 12px 18px;
  color: #20242A;
  font-size:15px;
  font-family:PingFangSC-Medium,PingFang SC;
  font-weight: 500;
}
.teacherDetail .code{
  margin: 0 20px 16px;
  color: #5B6066;
  font-size:14px;
font-family:PingFangSC-Regular,PingFang SC;
}
.teacherDetail .teacherIntr{
  color: #5B6066;
  font-size:14px;
font-family:PingFangSC-Regular,PingFang SC;
  line-height: 20px;
  margin:0 20px;
}
</style>