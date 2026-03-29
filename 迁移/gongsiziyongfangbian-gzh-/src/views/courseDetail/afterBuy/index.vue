<template>
<div class="afterBuyBox">
  <!-- 视频 -->
  <van-sticky v-if="courseLessonType==2">
    <div class="page-section tc">
      <video-player class="myvideo" id="myVideo"
          ref="videoPlayer"
          :options="playerOptions"
          :playsinline="true"
          customEventName="customstatechangedeventname"
          @play="videoPlay($event)"
          @pause="videoStop($event)"
          @ended="videoEnde($event)"
        >
    </video-player>
    
      </div>
    </van-sticky>
    <van-sticky v-if="courseLessonType==1">
     <!-- 音频 -->
  <div class="page-section tc"> 
    <a-player :music="{
          title:' ',
          artist: ' ',
          src: courseLessonUrl
        }" id="myAudio" v-if='isAudioShow' class="myaudio" @play="audioPlay" @pause="audioStop" @ended="audioEnde" @error="audioErrorCallback" ></a-player>
   
    </div>
  </van-sticky>

  <!-- 课程信息 -->
  <div class="courseBox">
    <div class="oneLine">
      <span class="name">{{infoList.courseTypeValue}}</span>
      <span class="course">{{infoList.courseName}}</span>
    </div>
    <div class="twoLine">
      <span style="float:left;">{{infoList.totalhours}}课时</span>
      <span style="float:right;">{{infoList.stuCourseNumber}}人正在学习</span>
    </div>
  </div>
 
  <!-- tab切换 -->
<van-tabs :active="active" swipe-threshold='6' color="#B52AF1" title-active-color="#B52AF1" title-inactive-color="#91959A" @change="tabChange">
  <van-tab title="目录">
    <div style="color:#20242A;font-size:17px;font-weight:500;padding:15px 16px 5px;background:#fff;">课程目录</div>
     <courseCatalogue ref='courseCatalogue' :courseCatalogList="courseCatalogList" :courseLessonId="courseLessonId1" @update="update"></courseCatalogue>
  </van-tab>
  <van-tab title="详情">
    <div style="color:#20242A;font-size:17px;font-weight:500;padding:15px 16px 0;background:#fff;">本节内容</div>
    <div class="detailBox">
      <div class="titleBox"><div class="verticalLine"></div><div class="title">学习任务</div></div>
      <div class="detail">{{remark}}</div>
      <div class="titleBox"><div class="verticalLine"></div><div class="title">课时内容</div></div>
       <div class="detail"> <div class="content" v-html="courseLessonIntr"></div></div>
    </div>
    <div style="color:#20242A;font-size:17px;font-weight:500;margin-top:10px;padding:15px 16px 15px;background:#fff;">课程简介</div>
      <div class="detailBox" v-if="infoList.courseIntr">
        <div class="detail">{{infoList.courseIntr}}</div>
    </div>
    <div style="min-height:17px;margin-top:10px;padding:15px 0;background:#fff;">
      <div style="color:#20242A;font-size:17px;font-weight:500;padding:0 16px;">授课老师</div>
      <teacherModule :teacherList="teacherList"></teacherModule>
    </div>
    
  </van-tab>
  <van-tab title="评价">
    <van-list
    v-model="loading"
    :finished="finished"
    finished-text="没有更多了"
    :error.sync="error"
    error-text="请求失败，点击重新加载"
    :immediate-check="false"
    @load="getEvalList"
    >
    <estimateModule :estimateList="estimateList" :schoolId="schoolId" :courseId="courseId" @getEvalList="getEvalList"></estimateModule>
    </van-list>
    
  </van-tab>
  <van-tab title="作业">
    <!-- <homeWorkModule></homeWorkModule> -->
    <div class="homeWorkBox">
       <div class="homeWork" v-for="(item,index2) in homeWorkList" :key="item.courseLessonWorkId" v-if='index2 == index&&show==1'>
       
          <div class="titleBox" >
            <div class="title">{{item.workTopicTypeValue}}</div>
            <div class="num">
              <span style="color:#F6910C;">{{index+1}}</span>/{{homeWorkList.length}}
            </div>
          </div>
          <div >
            <!-- 判断题 -->
            <tureOrfalseQuestion v-if="item.workTopicType==3" :homeWork="item" @isDisabled="isDisabled"/>
            <!-- 单选题 -->
            <singleChoice v-if="item.workTopicType==1" :homeWork="item" @isDisabled="isDisabled"/>
            <!--多选题-->
            <multipleChoice v-if="item.workTopicType==2" :homeWork="item" @isDisabled="isDisabled"/>
            <!-- 填空题 -->
            <completion v-if="item.workTopicType==4" :homeWork="item" @isDisabled="isDisabled"/>
            <!-- 问答题 -->
            <essayQuestion v-if="item.workTopicType==5" :homeWork="item" @isDisabled="isDisabled"/>
           </div>
           <!-- 答案解析 -->
        <div class="answerKeyBox" v-if="answerKeyShow==1">
          <div class="title" v-if="item.workTopicAnswer">正确答案：</div>
          <div class="answerKey" v-if="item.workTopicAnswer">{{item.workTopicAnswer}}</div>
          <div class="title" v-if="(item.resultFlagValue&&item.workTopicType==5)||(item.resultFlagValue&&item.workTopicType==4)">老师批阅结果：</div>
          <div class="answerKey" v-if="(item.resultFlagValue&&item.workTopicType==5)||(item.resultFlagValue&&item.workTopicType==4)">{{item.resultFlagValue}}</div>
          <div class="title" v-if="(item.result&&item.workTopicType==5)||(item.result&&item.workTopicType==4)">老师批阅内容：</div>
          <div class="answerKey" v-if="(item.result&&item.workTopicType==5)||(item.result&&item.workTopicType==4)">{{item.result}}</div>
          <div class="title">答案解析：</div>
          <div class="answerKey">{{item.workTopicRemark}}</div>
        </div>
        
       </div>
       <div class="submitBox" v-if="show==2">
          <div class="title">{{courseLessonName}}</div>
          <div v-for="(numItem,numIndex) in NumViewList" :key='numIndex' :class="['sign-setting-border',numItem.resultFlag==0?'noselected':'selected']">{{numIndex+1}}</div>
          <div class="circle">
            <van-circle size="120" v-model="currentRate" :rate="rate" :speed="100" :text="rate+'%'" color="#B52AF1" layer-color="#eeeeee" stroke-width="60" />
          </div>
          <!-- 重新练习和答案解析按钮 -->
          <div class="aginBtn">
          <van-button round color="#B52AF1" style="font-size:18px;height:44px;" block @click="analysis(1)">查看解析</van-button>
            <van-button round plain hairline style="margin-top:20px;font-size:18px;height:44px;color:#20242A;box-shadow:0px 4px 7px 0px rgba(218,218,218,0.32);" block @click="again(1)">重新练习</van-button>
          </div>
        </div>
         
          <!-- 上一题和下一题 -->
        <div class="nextBtn" v-if="show==1">
          <van-button round plain hairline color="#B52AF1" style="font-size:14px;height:30px;margin-right:10px;color:#B52AF1;" @click="toBefore" :disabled="beforeBtnDisabled">上一题</van-button>
          <van-button round v-if="index+1==homeWorkList.length&&!(homeWorkList[0]&&homeWorkList[0].studentWorkAnswerId)" color="#B52AF1" style="font-size:14px;height:30px;" :disabled="nextBtnDisabled" @click="upWork">提交作业</van-button>
          <van-button round v-if="(homeWorkList[0]&&homeWorkList[0].studentWorkAnswerId&&index+1==homeWorkList.length)" color="#B52AF1" style="font-size:14px;height:30px;" :disabled="nextBtnDisabled" @click="result">查看结果</van-button>
          <van-button v-if="index+1!=homeWorkList.length" round plain hairline color="#B52AF1" style="font-size:14px;height:30px;" @click="toNext" :disabled="nextBtnDisabled">下一题</van-button>
        </div>
    </div>
  </van-tab>
</van-tabs>
</div>

</template>
<script>
import 'video.js/dist/video-js.css';
import { videoPlayer } from 'vue-video-player'
import VueAplayer from 'vue-aplayer'
import {getChapter,getTeacherList,getEvalList,addStudentRecord,getCourseLessonIntr,getLessonWorkList,addOrUpdateWorkAnswer,getCourseLessonNumView,updateReDoWork}  from '@/API/courseDetail'
import estimateModule from './components/estimateModule'
import teacherModule from '@/components/teacherModule'
import completion from './components/completion'
import essayQuestion from './components/essayQuestion'
import multipleChoice from './components/multipleChoice'
import singleChoice from './components/singleChoice'
import tureOrfalseQuestion from './components/tureOrfalseQuestion'
import courseCatalogue from './components/courseCatalogue/index'
const SITE = require('SITE')
const baseUrl = SITE['baseUrl']
export default {

    data(){
        return{
          courseLessonType:null,
          courseLessonUrl:'',
          remark:'',
          courseLessonIntr:'',
          name: '',
          author: '',
          courseCatalogList:[],
          estimateList:[],
          teacherList:[],
          homeWorkList:[],
          pageSize:10,
          pageNum:1,
          finished:false,
          loading:false,
          error:false,
          show:1,//显示状态
          total:6,//总题数
          stage:4,//题目类型
          isTrue:true,
          answerKeyShow:0,
          index:0,//当前显示题目对应homeWorkList下标
          isAnswer:1,//是否答过题 1未回答 2已回答
          beforeBtnDisabled:true,//是否禁用上一题按钮
          studyState:0, //1正在学习 2已学完 0未学习
          resultBtnShow:false,//查看解析结果按钮显示隐藏
          subjecTiveFlag:'',
          teacherCheckFlag:'',
          NumViewList:[],
          courseLessonId1:this.courseLessonId,
          courseLessonName1:this.courseLessonName,
          chapterId1:this.chapterId,
          resolution1:this.resolution,
          playerOptions: {
            // videojs options
            muted: true,
            language: 'en',
            playbackRates: [0.7, 1.0, 1.5, 2.0],
            loop: false,
              notSupportedMessage: '此视频暂无法播放，请稍后再试',
              sources: [{
                type: "video/mp4",
                //src:'http://wxsnsdy.tc.qq.com/105/20210/snsdyvideodownload?filekey=30280201010421301f0201690402534804102ca905ce620b1241b726bc41dcff44e00204012882540400&bizid=1023&hy=SH&fileparam=302c020101042530230204136ffd93020457e3c4ff02024ef202031e8d7f02030f42400204045a320a0201000400',
                src:''
              }],
            poster: "",

          },
        
          currentRate:0,//进度条动画过程中的实时进度
          rate:0,//目标进度
          isOnePlay:false,//是否为第一次点击播放按钮
          isAudioShow:false
        }
    },
    props:{
    courseId:{
      default:null
    },
    schoolId:{
      default:0
    },
    courseLessonId:{
      default:null
    },
    chapterId:{
      default:null
    },
    infoList:{
      type:Object,
      default:()=>{return {}}
    },
    active:{
      default:0//当前激活标签对应的索引值
    },
    resolution:{
      default:0//是否显示答案解析 0否 1是
    },
    courseLessonName:{//课时名称
      default:''
    }
   
  },
    components: {
    videoPlayer,
    'a-player': VueAplayer,
     estimateModule,
     teacherModule,
     completion,
     essayQuestion,
     multipleChoice,
     singleChoice,
     tureOrfalseQuestion,
     courseCatalogue
  },
  computed: {
     nextBtnDisabled(data){
      var homeWorkList = this.homeWorkList
      var currentIndex = this.index
      var currentItem = homeWorkList[currentIndex] || {}
      if(!currentItem.answer&&currentItem.answer!=0 || currentItem.answer.length == 0){
          return true
      }
      return false
    },
    player() {
        return this.$refs.videoPlayer.player
      }
  },
  mounted(){
     
     this.getTeacherList()
     this.getEvalList()
    this.update()
    this.analysis()
     console.log(this.chapterId1,"chapterId1")
    // console.log(this.playerOptions)
  },
  methods:{
    tabChange(active){
      if(active===0){
        this.resetLessonTree()
      }
    },
     //获取课程老师
async getTeacherList(){
  var params = {
    "courseId":this.courseId,
    "schoolId":this.schoolId,
    "customerId":this.$store.state.user.userInfo.customerId
  }
   const res = await getTeacherList(params)
  // console.log("teacher",res)
   if(res && res.rsCode=='AAAAAAA'){
      this.teacherList=res.data.list
   }else{
    this.$toast(res.rsMsg||'请求失败');
   }
},
  //获取课程章节目录信息并更新其他接口
    async getChapter(){
      var params = {
        "courseId":this.courseId,
        "schoolId":this.schoolId,
        "studentId":this.$store.state.user.userInfo.studentId,
        "customerId":this.$store.state.user.userInfo.customerId
      }
      const res = await getChapter(params)
    //  console.log(res)
      if(res && res.rsCode=='AAAAAAA'){
        var courseCatalogList = res.data.chapterList
        var courseLessonId  = this.courseLessonId1 //初始默认选中课时
        var courseLessonName = this.courseLessonName1 //初始默认课时名称
        var chapterId=this.chapterId1
        if(!courseLessonId){
          for(var i=0 ;i<courseCatalogList.length;i++){
            var item =courseCatalogList[i]
            if(item.lessonList && item.lessonList.length > 0){
              courseLessonId = item.lessonList[0].courseLessonId
              courseLessonName=item.lessonList[0].courseLessonName
              chapterId=item.chapterId
              // if(item.lessonList[0].learnRecordState==0){
              //     item.lessonList[0].learnRecordState=1
              // }
              break
            }
          }
        }
          this.courseCatalogList=courseCatalogList
            this.courseLessonId1=courseLessonId
            this.courseLessonName1=courseLessonName
             this.chapterId1=chapterId
          this.getCourseLessonIntr()
          this.getLessonWorkList()
          this.resetLessonTree()
      }else{                          
        this.$toast(res.rsMsg||'请求失败');
      }
    }, 
    //获取课程章节目录信息
    async getChapter1(){
      var params = {
        "courseId":this.courseId,
        "schoolId":this.schoolId,
        "studentId":this.$store.state.user.userInfo.studentId,
        "customerId":this.$store.state.user.userInfo.customerId
      }
      const res = await getChapter(params)
    //  console.log(res)
      if(res && res.rsCode=='AAAAAAA'){
        this.courseCatalogList = res.data.chapterList
        this.resetLessonTree()
      }else{                          
        this.$toast(res.rsMsg||'请求失败');
      }
    }, 
     //获取章节目录后 触发子组件重新渲染tree
    resetLessonTree(){
    
      this.$nextTick(()=>{
            this.$refs.courseCatalogue.initTree()
          })
    },
    //获取视频音频链接以及详情
    getCourseLessonIntr(){
     var courseLessonId  = this.courseLessonId1 
      var courseActive = courseLessonId;
      this.$store.commit('user/updateCurseActive',courseActive)
      var params = {
        "courseLessonId":courseLessonId,
        "schoolId":this.schoolId,
        "customerId":this.$store.state.user.userInfo.customerId
      }
      getCourseLessonIntr(params).then(res=>{
    //  console.log(res)
      if(res && res.rsCode=='AAAAAAA'){
         this.courseLessonUrl=res.data.courseLessonUrl
         this.isAudioShow=true
         this.courseLessonType=res.data.courseLessonType
         if(this.playerOptions.sources[0]){
            this.playerOptions.sources[0].src=baseUrl+res.data.courseLessonUrl
         }
        
         this.remark=res.data.remark
         this.courseLessonIntr=res.data.courseLessonIntr
      }else{
         this.$toast(res.rsMsg||'请求失败');
      }
    })
    },
    //点击课时更新相应课时的信息
    update(e){
      this.studyState=1
      this.isOnePlay=false
      this.show=1
        this.index=0
        this.answerKeyShow=0
      if(e){
        //直接进入课程购买后详情页后点击课程章节更新对应数据
        this.chapterId1=e.chapterId
          this.courseLessonId1=e.courseLessonId
          this.courseLessonName1=e.courseLessonName
        this.addStudentRecord()
        
      }else {
        this.getChapter()
      }
     
      
    },
    addStudentRecord(){
     
      let  params={
        schoolId:this.schoolId,
        courseId:this.courseId,
        studentId:this.$store.state.user.userInfo.studentId,
        chapterId:this.chapterId1,
        courseLessonId:this.courseLessonId1,
        customerId:this.$store.state.user.userInfo.customerId,
        state:this.studyState //1正在学习 2已学完
      }
     const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
      addStudentRecord(params).then(res=>{
        toast.clear()
        if(res && res.rsCode=='AAAAAAA'){
          if(this.isOnePlay){
              // this.getChapter1()   //ren 注释接口 音频需要点击第二次才能正常播放
          }else{
            this.getChapter()
          }
         }else{
           this.$toast(res.rsMsg||'请求失败');
         }
      })
    },
  
    //获取评价列表
    getEvalList(e){
      if(e){
        this.pageNum=1
      }
      let params={
        pageSize:this.pageSize,
        pageNum:this.pageNum,
        schoolId:this.schoolId,
        courseId:this.courseId,
        customerId:this.$store.state.user.userInfo.customerId
      }
      this.loading = true;
      this.error = false;
      getEvalList(params).then(res=>{
        if(res && res.rsCode=='AAAAAAA'){
          let resList =  res.data.list  //接口返回数据
          let dataList = this.estimateList // 此时的data数据
          let endList = []
          let finished = false
          if(this.pageNum == 1){
           endList = resList
          }else{
           endList = dataList.concat(resList)
          }
          if(resList.length < this.pageSize){
           finished = true
          }
          this.estimateList=endList
          this.pageNum++
          this.finished=finished
        this.loading = false;
          this.error = false;
        }else{
       
         this.finished = false;
          this.loading = false;
          this.error = true;
        }
      })
    },
   
  //获取作业信息
    getLessonWorkList(){
      let  params={
        courseId:this.courseId,
        studentId:this.$store.state.user.userInfo.studentId,
        courseLessonId:this.courseLessonId1,
        customerId:this.$store.state.user.userInfo.customerId
      }
    
      getLessonWorkList(params).then(res=>{
        if(res && res.rsCode=='AAAAAAA'){
          this.homeWorkList=res.data.list
            this.subjecTiveFlag=res.data.subjecTiveFlag //0不包含填空以及问答题 1包含
            this.teacherCheckFlag=res.data.teacherCheckFlag
         }else{
          this.$toast(res.rsMsg||'请求失败');
         }
      })
    },
    //上一题
        toBefore() {
            //index > 0 时触发
            if (this.index > 0) {
              this.index--;
              //index = 0 时将上一题禁用
              this.beforeBtnDisabled=this.index <= 0 ? true : false
                this.index=this.index
            }
     
          },
          //下一题
          toNext() {
            if (this.index < this.homeWorkList.length) {
              this.index++;
              this.beforeBtnDisabled= false
              this.index=this.index
              
            }
     
          },
    
    //答案未填写时下一题按钮不可点击
    isDisabled(e){
      if(this.homeWorkList[0].studentWorkAnswerId){
          // this.nextBtnDisabled= false
        }else{
          if(e.answer&&e.answer.length!=0){
            // this.nextBtnDisabled= false
              // this.homeWorkList[this.index]=e
          }else{
            // this.nextBtnDisabled= true
          }
        }
      
      
    
    },
    //提交作业
    upWork(){
      const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
      addOrUpdateWorkAnswer({list:this.homeWorkList,customerId:this.$store.state.user.userInfo.customerId}).then(res=>{
         toast.clear()
      if(res && res.rsCode=='AAAAAAA'){
        this.resultBtnShow=true
        this.getLessonWorkList()
      }else{
        this.$toast(res.rsMsg||'请求失败');
      }
    })
    },
    //查看结果
    result(){
      if(this.subjecTiveFlag==0){
        //不包含填空或者问答题
        this.show=2
        this.getCourseLessonNumView()
      }else{
        if(this.teacherCheckFlag==1){
          this.show=2
          this.getCourseLessonNumView()
         
        }else{
          this.$toast('待老师批阅后查看')
        }
       
      }
    },
    //作业正确错误数字显示
    getCourseLessonNumView(){
      let params={
        courseLessonId:this.courseLessonId1,
        courseId:this.courseId,
         studentId:this.$store.state.user.userInfo.studentId,
         schoolId:this.schoolId,
         customerId:this.$store.state.user.userInfo.customerId
      }
     const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
      getCourseLessonNumView(params).then(res=>{
       toast.clear()
        if(res && res.rsCode=='AAAAAAA'){
          let num=0
          this.NumViewList=res.data.list
          for(let i in res.data.list){
            if(res.data.list[i].resultFlag===0){
              num=num+1
            }
          }
          let rate1=Math.round(num / (res.data.count)* 10000) / 100.00 
          this.rate=rate1
        }else{
           this.$toast(res.rsMsg||'请求失败');
        }
      })
    },
    //查看解析
    analysis(val){
      if(val){
        this.resolution1=val
      }
      if(this.resolution1==1){
        this.index=0
          this.show=1
          this.answerKeyShow=1
          this.beforeBtnDisabled=true
      }else{
        this.answerKeyShow=0
      }
    },
    //重新练习，清空以前的提交作业数据。
    again(){
       this.homeWorkList = []
      this.$nextTick(()=>{
        this.again2()

      })
    },
    again2(){
        let params={
          courseLessonId:this.courseLessonId1,
          courseId:this.courseId,
           studentId:this.$store.state.user.userInfo.studentId,
           schoolId:this.schoolId,
           customerId:this.$store.state.user.userInfo.customerId
        }
        const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
        updateReDoWork(params).then(res=>{
          toast.clear()
          if(res && res.rsCode=='AAAAAAA'){
            this.index=0
              this.show=1
              this.answerKeyShow=0
              this.beforeBtnDisabled=true
              this.resultBtnShow=false
            this.getLessonWorkList()
          }else{
            this.$toast(res.rsMsg||'请求失败');
          }
        })
     
    },

     //视频播时触发
    videoPlay(){
     if(!this.isOnePlay){
       this.studyState=1
       this.isOnePlay=true
      this.addStudentRecord()
     }
    },
    //视频暂停时触发
    videoStop(){},
    //当播放到末尾时触发 ended 事件
    videoEnde(){
      this.isOnePlay=true
      this.studyState=2
      this.addStudentRecord()
    },
    //视频播放出错时触发
    videoErrorCallback: function(e) {
    
      console.log('视频错误信息:')
    },
    //音频播时触发
    audioPlay(){
     
     if(!this.isOnePlay){
       this.studyState=1
       this.isOnePlay=true
      this.addStudentRecord()
     }
     
    },
    //音频暂停时触发
    audioStop(){},
    //当播放到末尾时触发 ended 事件
    audioEnde(){
      this.isOnePlay=true
      this.studyState=2
      this.addStudentRecord()
    },
    //音频播放出错时触发
    audioErrorCallback: function(e) {
      console.log('音频错误信息:')
    }
  }
}
</script>
<style scoped lang="less">
.afterBuyBox{
  height: 100%;
}
 

  /deep/ .video-js .vjs-big-play-button {
    background-color: rgba(0,0,0,0.45);
    outline: none;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translateY(-50%) translateX(-50%);
  }
  // .afterBuyBox /deep/ #vjs_video_3{
  //   width: 100%;
  //   height: 150px;
  // }

.afterBuyBox .myaudio{
  display: flex;
  flex-direction: column;
}

.afterBuyBox .courseBox{
  min-height:48px;
  background-color: #fff;
  padding:16px;
 margin-bottom: 10px;
}
.afterBuyBox .courseBox .oneLine{
  display: inline-block;
  width: 100%;
  height: 20px;
  margin-bottom: 12px;
}
.afterBuyBox .courseBox .oneLine .name{
  background-color: #00C0F9;
  font-size:12px;
  color: #fff;
  height: 20px;
  line-height: 20px;
  padding: 0 8px;
  margin-right: 12px;
  border-radius:3px;
}
.afterBuyBox .courseBox .oneLine .courseName{
color: #20242A;
font-size:18px;
font-weight:500;
line-height: 20px;
}
.afterBuyBox .courseBox .twoLine{
  color: #5B6066;
  font-size: 12px;
}
.afterBuyBox .detailBox{
  background-color: #fff;
  padding: 0 16px 16px;
}
.afterBuyBox .detailBox .detail{
  font-size:14px;
  color: #5B6066;
  line-height: 20px;
}
.afterBuyBox .detailBox .titleBox .title{
  color: #20242A;
  font-size: 15px;
  font-weight:500;
  line-height: 40px;  
}
.afterBuyBox .detailBox .titleBox .verticalLine{
  float: left;
  height: 12px;
  width: 4px;
  background-color: #8c10c1;
  margin: 14px 8px 0 0;
}
.afterBuyBox .tabClass{
  color: #91959A;
  font-size:16px;
}
.afterBuyBox .tabActiveClass{
  color: #20242A;
  font-size:16px;
font-weight:500;
}

/* 作业 */
.homeWorkBox{
  background-color: #fff;
}
.homeWorkBox .num{
  height: 60px;
  line-height: 60px;
  color: #B52AF1;
  float: right;
  padding: 0 16px;
  background-color: #fff;
}
.homeWorkBox .homeWork{
  background-color: #fff;
  padding: 0 16px 20px;
}
.homeWorkBox .homeWork .titleBox{
  height: 60px;
  line-height: 60px;
}
.homeWorkBox .titleBox .title{
  margin-top: 20px;
  float: left;
  color: #20242A;
  font-size: 12px;
  line-height: 20px;
  background-color: #E1EBEE;
  padding:0 8px;
}
.homeWorkBox .submitBox{
  background-color: #fff;
  padding: 18px 16px;
}
.homeWorkBox .submitBox .title{
color: #20242A;
font-size:15px;
font-weight:500;
margin-bottom: 18px;
}
.homeWorkBox .submitBox .sign-setting-border{
  display: inline-block;
  height: 32px;
  width: 18%;
  margin:8px 0.5% 0;
  border-radius:3px;
  text-align: center;
  line-height: 32px;
  font-size:15px;
}
.homeWorkBox .submitBox .selected{
  background-color: rgba(227,17,17,0.2);
  color: #E14949;
  border:1px solid #E14949;
}
.homeWorkBox .submitBox .noselected{
  background-color: rgba(56,200,103,0.2);
  color: #38C867;
  border:1px solid #38C867;
}
.homeWorkBox .aginBtn{
  background-color:#fff;text-align:center;line-height:44px;padding:80px 22px 40px;
}
.homeWorkBox .answerKeyBox{
  background-color: #fff;
  padding: 10px 16px;
  border-top: 1px solid #F2F2F2;
}
.homeWorkBox .answerKeyBox .title{
  color: #20242A;
  font-size:15px;
  font-weight:500;
  margin: 10px 0;
}
.homeWorkBox .answerKeyBox .answerKey{
  color: #20242A;
  font-size: 14px;
  line-height: 20px;
}
.homeWorkBox .nextBtn{
  height:60px;width:100%;text-align:center;line-height:60px;margin:10px 0;
}
.content /deep/ *{
    padding: 0;
    margin: 0;
    word-break:break-all;
}

.homeWorkBox .van-circle{
  display: block;
margin: 26px auto 0;
}
.afterBuyBox /deep/.video-js{
  width:100%!important;
  height: 150px!important;
}
</style>