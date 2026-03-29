<template>
<div>
<div class="titleBox" v-if="item.chapterId">
   <div v-if="item.chapterId">
     	<div class="verticalLine"></div>
 	    <div class="title">{{item.chapterName}}</div>
   </div>

<!-- 遍历课时 -->
    <div v-if='item.lessonList && item.lessonList.length>0'>
      <div v-for="courseItem in item.lessonList" :key='courseItem.courseLessonId'  >
          <courseItem :parent='item' @update='listeningTestChapter' :item='courseItem' />
      </div>
     </div>
  <!-- 遍历章节 -->
    <div v-if='item.children && item.children.length>0'>
      <div v-for="courseItem in item.children" :key='courseItem.chapterId' class="courseBox1" >
          <courseItem :parent='item' @update='listeningTestChapter' :item='courseItem' />
      </div>
     </div>

 </div>

 <div v-else :class="['courseBox','course-item',$store.state.user.courseActive==item.courseLessonId ? 'active':'']"  @click="listeningTest()">
 	<span class="courseName">{{item.courseLessonName}} 「{{item.minutes}}分{{item.seconds}}秒」</span>
 			<!-- <div wx:if="{{isShow==1}}">
 				<div class="btn" wx:if="{{item.courseLessonId == courseSelect}}">试听</div>
 			</div> -->
 			<div >
 				<div class="yixue" v-if="item.learnRecordState==2">
 					<van-icon name="stop-circle-o" size="12px" color="#D4D4D4" />
 					<span class="text">已学习</span>
 				</div>
 				<div class="zhengxue" v-if="item.learnRecordState==1">
 					<van-icon name="stop-circle-o" size="12px" color="#B52AF1" />
 					<span class="text">正在学习</span>
 				</div>
 				<div class="weixue" v-if="item.learnRecordState==0">
 					<van-icon name="circle" size="12px" color="#D4D4D4" />
 					<span class="text">未学习</span>
 				</div>
 			</div>
 </div>
 </div>
</template>
<script>
// import courseItem from '../courseCatalogue/course-item'
export default {
    name:'courseItem',
    data(){
        return{}
    },
    props:{
        item:{
            type:Object,
            default:()=>{return {}}
         },
         parent:{
            type:Object,
            default:()=>{return {}}
         },
        
    },
    components: {
    //  courseItem
  },
  computed: {},
  mounted(){},
  methods:{
      listeningTest(){
        console.log('item',this.parent)

      var item = this.item
      var parent = this.parent
      var chapterId = parent.chapterId
      var courseId =parent.courseId
      var params ={
        courseLessonId:item.courseLessonId,
        courseLessonName:item.courseLessonName,
        chapterId,
        courseId
      }
       var courseActive = item.courseLessonId;
      this.$store.commit('user/updateCurseActive',courseActive)
      this.$emit('update',params);
  },
  listeningTestChapter(event){
    var course = event
    var params ={
      courseLessonId:course.courseLessonId,
      chapterId:course.chapterId,
      courseLessonName:course.courseLessonName,
      courseId:course.courseId
    }
   
    this.$emit('update',params);
  },
  }
}
</script>
<style scoped lang="less">
.hiddenCourse{
  max-height: 400px;
  overflow: hidden;
}
 .titleBox{
  /* padding: 0 16px; */
  box-sizing: border-box;
  width: 100%;
  
}
 .title{
  color: #20242A;
  font-size: 15px;
  font-weight:500;
  padding:5px 0; 
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.verticalLine{
  float: left;
  height: 12px;
  width: 4px;
  background-color: #8c10c1;
  margin: 9px 8px 0 0;
}
.courseBox{
  box-sizing: border-box;
  font-size: 14px;
  color: #20242A;
  /* margin:5px 10px; */
  /* display: flex; */
  padding: 0 16px;
}
.courseBox1{
  padding: 0 0 0 16px;
}
 .courseBox .courseName{
  flex: 1;
   word-break:break-all;
}
 .active{
  background-color: #f4f5f9;
}
.btn{
  background-color: #f6910c;
  color: #fff;
  width: 50px;
  height: 25px;
  border-radius: 10px;
  margin-top: 7.5px;
  text-align: center;
  float: right;
  line-height: 25px;
}
.moreBtn{
  width: 160px;
  height: 35px;
  line-height: 35px;
  text-align: center;
  border-radius: 20px;
  background-color: #f4f5f9;
  color: #bbbbbd;
  margin:0 auto;
}
.yixue .text{
color: #91959A;
margin-left: 8px;
font-size:12px;
}
.zhengxue .text{
  color: #B52AF1;
margin-left: 8px;
font-size:12px;
}
.weixue .text{
  color: #5B6066;
  margin-left: 8px;
  font-size:12px;
  }
  .marginClass{
height: 10px;
width: 100%;
background-color: #F4F5F7;
  }

  .course-item{
    display: flex;
    padding: 5px 16px;
  }
</style>