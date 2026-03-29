<template>
<div style="background:#fff;height:100%;">


<div class="homeWorkbox">
    <div class="homeWork" v-for="(item,index2) in homeWorkList" :key="index2" v-if="index2 == index && show==1">
      <!-- <div class="courseTitle">
        <div class="name1">初中数学</div>
        <div class="name2">初中数学串讲</div>
      </div> -->
      <div class="topicBox">
        <div class="dot"></div>
        <span class="courseName">{{courseLessonName}}</span>
      </div>
       <div class="homeWork" v-if="show==1">
          <div class="titleBox">
            <div class="title">{{item.workTopicTypeValue}}</div>
            <div class="num">
              <span style="color:#F6910C;">{{index+1}}</span>/{{homeWorkList.length}}
            </div>
          </div>
          <div >
            <!-- 判断题 -->
            <tureOrfalseQuestion v-if="item.workTopicType==3" :homeWork="item"/>
            <!-- 单选题 -->
            <singleChoice v-if="item.workTopicType==1" :homeWork="item"/>
            <!--多选题-->
            <multipleChoice v-if="item.workTopicType==2" :homeWork="item" />
            <!-- 填空题 -->
            <completion v-if="item.workTopicType==4" :homeWork="item"/>
            <!-- 问答题 -->
            <essayQuestion v-if="item.workTopicType==5" :homeWork="item"/>
           </div>
       </div>
       </div>
       <div class="submitBox" v-if="show==2">
         <div class="topicBox" style="margin-bottom:16px;">
          <div class="dot"></div>
          <span class="courseName">{{courseLessonName}}</span>
        </div>
          <div v-for="(numItem,numIndex) in NumViewList" :key='numIndex' :class="['sign-setting-border',numItem.resultFlag==0?'noselected':'selected']">{{numIndex+1}}</div>
          <div class="circle">
            <van-circle size="120" v-model="currentRate" :rate="rate" :speed="100" :text="rate+'%'" color="#B52AF1" layer-color="#eeeeee" stroke-width="60" />
          </div>
          <!-- 重新练习和答案解析按钮 -->
          <div class="aginBtn">
          <van-button round color="#B52AF1" style="font-size:18px;height:44px;" block @click="resolution">查看解析</van-button>
            <van-button round plain hairline style="margin-top:20px;font-size:18px;height:44px;color:#20242A;box-shadow:0px 4px 7px 0px rgba(218,218,218,0.32);" block @click="again">重新练习</van-button>
          </div>
        </div>
     
          <!-- 上一题和下一题 -->
        <div class="nextBtn" v-if="show==1">
          <van-button round plain hairline color="#B52AF1" style="font-size:14px;height:30px;margin-right:10px;color:#B52AF1;" @click="toBefore" :disabled="beforeBtnDisabled">上一题</van-button>
          <van-button round v-if="index+1==homeWorkList.length" color="#B52AF1" style="font-size:14px;height:30px;" :disabled="nextBtnDisabled" @click="result">查看结果</van-button>
          <van-button v-if="index+1!=homeWorkList.length" round plain hairline color="#B52AF1" style="font-size:14px;height:30px;" @click="toNext" :disabled="nextBtnDisabled">下一题</van-button>
        </div>
    </div>

    
</div>
</template>
<script>
import {getLessonWorkList,getCourseLessonNumView,updateReDoWork}  from '@/API/myStudy'
import tureOrfalseQuestion from '../../courseDetail/afterBuy/components/tureOrfalseQuestion'
import singleChoice from '../../courseDetail/afterBuy/components/singleChoice'
import multipleChoice from '../../courseDetail/afterBuy/components/multipleChoice'
 import completion from '../../courseDetail/afterBuy/components/completion'
import essayQuestion from '../../courseDetail/afterBuy/components/essayQuestion'
export default {

    data(){
        return{
            isShow:2,
            homeWorkList:[],
            show:'1',//显示状态
            total:6,//总题数
            stage:4,//题目类型
            isTrue:true,
            answerKeyShow:1,
            index:0,//当前显示题目对应homeWorkList下标
            isAnswer:1,//是否答过题 1未回答 2已回答
            beforeBtnDisabled:true,//是否禁用上一题按钮
            nextBtnDisabled:false,//是否禁用下一题按钮
            studyState:0, //1正在学习 2已学完 0未学习
            courseLessonId:'',
            courseId:'',
            schoolId:'',
            courseLessonName:'',
            teacherCheckFlag:'',
            subjecTiveFlag:'',//0不包含填空以及问答题 1包含
            NumViewList:[],
            currentRate:0,//进度条动画过程中的实时进度
          rate:0//目标进度
        }
    },
    components: {
      tureOrfalseQuestion,
     singleChoice,
     multipleChoice,
     completion,
     essayQuestion
  },
  computed: {},
  mounted(){
    this.courseLessonId=this.$route.query.courseLessonId
      this.courseId=this.$route.query.courseId
      this.schoolId=this.$route.query.schoolId
      this.courseLessonName=this.$route.query.courseLessonName
      this.getLessonWorkList()
  },
  methods:{
    //获取作业信息
 getLessonWorkList(){
  let  params={
    courseId:this.courseId,//89,
    studentId:this.$store.state.user.userInfo.studentId,//87,
    courseLessonId:this.courseLessonId,//11
    customerId:this.$store.state.user.userInfo.customerId
  }
  const toast = this.$toast.loading({
    duration: 0, // 持续展示 toast
    forbidClick: true,
    message: '加载中',
    });
  getLessonWorkList(params).then(res=>{
    toast.clear()
    if(res && res.rsCode=='AAAAAAA'){
      this.homeWorkList=res.data.list,
        this.subjecTiveFlag=res.data.subjecTiveFlag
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
  //查看解析
  resolution(){
    this.$router.replace({
        name:"courseDetail",
    　　query:{
        courseId: this.courseId,
        schoolId:this.schoolId,
        courseLessonId:this.courseLessonId,
        active:3,
        resolution:1,
        courseLessonName:this.courseLessonName
      }
    }) 
   
  },

//重新练习，清空以前的提交作业数据。
again(){
  let params={
    courseLessonId:this.courseLessonId,//11,
    courseId:this.courseId,//89,
     studentId:this.$store.state.user.userInfo.studentId,//87,
     customerId:this.$store.state.user.userInfo.customerId,
     schoolId:this.schoolId//48
  }
 const toast = this.$toast.loading({
    duration: 0, // 持续展示 toast
    forbidClick: true,
    message: '加载中',
    });
  updateReDoWork(params).then(res=>{
    toast.clear()
    if(res && res.rsCode=='AAAAAAA'){
      this.$router.replace({
        name:"courseDetail",
    　　query:{
        courseId:this.courseId,
        schoolId:this.schoolId,
        courseLessonId:this.courseLessonId,
        active:3,
        courseLessonName:this.courseLessonName
      }
    }) 
      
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
          this.$toast('待老师批阅后查看');
        }
       
      }
    },
    //作业正确错误数字显示
    getCourseLessonNumView(){
      let params={
        courseLessonId:this.courseLessonId,//11,
        courseId:this.courseId,//89,
         studentId:this.$store.state.user.userInfo.studentId,//87,
         customerId:this.$store.state.user.userInfo.customerId,
         schoolId:this.schoolId//48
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
  }
}
</script>
<style scoped lang="less">
.homeWorkbox{
  padding-top: 16px;
}
.courseTitle{
  min-height: 20px;
  padding: 20px 16px 0;
  border-top: 1px solid #F2F2F2;
}
.courseTitle .name1{
  height: 20px;
  padding: 0 8px;
  line-height: 20px;
  color: #fff;
  background-color: rgba(0,192,249,0.8);
  border-radius:3px;
  font-size:12px;
  display: inline-block;
}
.courseTitle .name2{
color: #20242A;
font-size:18px;
display: inline-block;
line-height: 22px;
margin-left:12px;
}
.topicBox{
  background-color: #F4F5F7;
  min-height: 20px;
  padding: 12px 16px;
}
.topicBox .dot{
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background-color: #B52AF1;
  display: inline-block;
  margin: 5px 4px 0 0;
}
.topicBox .courseName{
  color: #20242A;
  font-size:16px;
  line-height: 20px;
}
.homeWorkbox .num{
  height: 60px;
  line-height: 60px;
  color: #B52AF1;
  float: right;
  padding: 0 16px;
  background-color: #fff;
}
.homeWorkbox .homeWork{
  background-color: #fff;
  padding: 0 16px 20px;
}
.homeWorkbox .homeWork .titleBox{
  height: 60px;
  line-height: 60px;
}
.homeWorkbox .titleBox .title{
  margin-top: 20px;
  float: left;
  color: #20242A;
  font-size: 12px;
  line-height: 20px;
  background-color: #E1EBEE;
  padding:0 8px;
}
.homeWorkbox .submitBox{
  background-color: #fff;
  padding: 0 16px 18px;
}
.homeWorkbox .submitBox .title{
color: #20242A;
font-size:15px;
font-weight:500;
margin-bottom: 18px;
}
.homeWorkbox .submitBox .sign-setting-border{
  display: inline-block;
  height: 32px;
  width: 18%;
  margin:8px 0.5% 0;
  border-radius:3px;
  text-align: center;
  line-height: 32px;
  font-size:15px;
}
.homeWorkbox .submitBox .selected{
  background-color: rgba(227,17,17,0.2);
  color: #E14949;
  border:1px solid #E14949;
}
.homeWorkbox .submitBox .noselected{
  background-color: rgba(56,200,103,0.2);
  color: #38C867;
  border:1px solid #38C867;
}
.homeWorkbox .aginBtn{
  background-color:#fff;text-align:center;line-height:44px;padding:80px 22px 40px;
}
.homeWorkbox .answerKeyBox{
  background-color: #fff;
  padding: 20px 16px;
  border-top: 1px solid #F2F2F2;
}
.homeWorkbox .answerKeyBox .title{
  color: #20242A;
  font-size:15px;
  font-weight:500;
  margin-bottom: 16px;
}
.homeWorkbox .answerKeyBox .answerKey{
  color: #20242A;
  font-size: 14px;
  line-height: 20px;
}
.homeWorkbox .nextBtn{
  height:60px;width:100%;text-align:center;line-height:60px;margin:10px 0;
}
.homeWorkbox .van-circle{
  display: block;
margin: 26px auto 0;
}
</style>