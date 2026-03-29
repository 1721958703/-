<template>
<div class="classmatesBox">
   <div class="titleBox">
      <div class="verticalLine"></div>
      <div class="title">{{courseitem.courseLessonName}}</div>
    </div>
    <div class="classmates" v-for="(srcitem,index) in list" :key='index' @click="goWorkList(srcitem.studentId,srcitem.schoolId,courseitem.courseLessonId)">
      <van-image class="classImg" fit="cover" width="44" height="44" :src="srcitem.studentImage || defaultImg" >
        <template v-slot:loading>
            <van-loading type="spinner" size="20" />
        </template>
        </van-image>
      <span class="className">{{srcitem.studentName}}</span>
    </div>
    <div class="classmates" v-if="showMore" @click="showmore">
      <van-icon name="more" size="46px" color="#E5E5E5"/>
      <span class="className" style="margin-top:-3px;" >更多</span>
    </div>
</div>
</template>
<script>
export default {
    data(){
        return{
            defaultImg:require('@/assets/images/head.png'),
             list:[],
            showMore:false
        }
    },
    props:{
      courseitem:{
        type:Object,
        default:()=>{return {}}
        },
      courseId:{
        default:null,
        },
      checkFalge:{
        default:0,
        },
  },
    components: {
     
  },
  computed: {},
  mounted(){
      this.showList()
  },
  methods:{
      showList(){
      if(this.courseitem.studentinfos.length>9){
        this.showMore=true
      }else{
        this.showMore=false
      }
      this.list=this.courseitem.studentinfos.slice(0,9)
    },
    showmore(){
      this.list=this.courseitem.studentinfos
       this.showMore=false
    },
    goWorkList(studentId,schoolId,courseLessonId){
      this.$router.push({
        name:"teach/perusalList/workList",
    　　query:{
        courseId: this.courseId,
        studentId:studentId,
        schoolId:schoolId,
        courseLessonId:courseLessonId,
        checkFalge:this.checkFalge
      }
    }) 
    }
  }
}
</script>
<style scoped lang="less">
.classmatesBox{
  background-color: #fff;
  padding:0 16px;
  margin-bottom: 6px;
}
.classmatesBox .title{
  color: #20242A;
  font-size: 15px;
  font-weight:500;
  line-height: 48px;  
}
.classmatesBox .verticalLine{
  float: left;
  height: 12px;
  width: 4px;
  background-color: #8c10c1;
  margin: 18px 8px 0 0;
}
.classmatesBox .classmates{
  width: 20%;
  min-height:60px;
  display: inline-block;
  vertical-align: top;
  margin-bottom: 16px;
  text-align: center;
}
.classmatesBox .classmates .classImg{
  height: 44px;
  width: 44px;
  border-radius: 50%;
  display: block;
  margin:0 auto;
  overflow: hidden;
}
.classmatesBox .classmates .className{
  text-align: center;
  font-size: 14px;
  color: #5B6066;
  font-family:PingFangSC-Regular,PingFang SC;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  line-clamp: 1;
  -webkit-box-orient: vertical;
  margin-top: 1px;
}
</style>