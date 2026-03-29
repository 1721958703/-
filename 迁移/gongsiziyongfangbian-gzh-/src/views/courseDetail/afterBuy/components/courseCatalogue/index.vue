<template>
<div style="background-color:#fff;padding-bottom:10px;">
  <div class="catalogueBox" v-for="item in treeCourse" :key="item.chapterId">
   <courseItem @update='listeningTest' :item='item' />
    <!-- <div class="{{isHidden ? '':'marginClass'}}"></div> -->
  </div>
</div>
</template>
<script>
import courseItem from './course-item'
import {treeDataTranslate } from '@/utils/index'
export default {
    data(){
        return{
            courseSelect:0,//判断是否选中
            treeCourse:[], //树形章节目录
        }
    },
    props:{
        courseCatalogList:{
            type:Array,
            default:()=>{return []}
         },
         courseLessonId:{
            default:null
         },
        isShow:{
            default:3
         },
    },
    components: {
     courseItem
  },
  computed: {},
  mounted(){
      
  },
  methods:{
      initTree(){
      var courseList = this.courseCatalogList
        var treeCourse = treeDataTranslate(courseList, 'chapterId', 'parentId') 
        this.treeCourse=treeCourse
    },
    listeningTest(event){
      console.log("event",event)
      var course = event
      var courseLessonId = course.courseLessonId
      var chapterId = course.chapterId
      var courseId = course.courseId
      var courseLessonName=course.courseLessonName
      var params ={
        courseLessonId,
        chapterId,
        courseId,
        courseLessonName
      }
      this.$emit('update',params);
    }
  }
}
</script>
<style scoped lang="less">
.hiddenCourse{
  max-height: 400px;
  overflow: hidden;
}
.catalogueBox{
  margin:0 16px;
}
 .catalogueBox .titleBox{
  padding: 0 16px;
}
</style>