
<template>
<div class="box" @click="goCourseDetail(item.courseId,item.schoolId)">
    <van-image class="imageClass topImg" fit="cover" :src="item.courseImage || defaultImg" >
      <template v-slot:loading>
        <van-loading type="spinner" size="20" />
      </template>
    </van-image>
    <div class="courseName" >{{item.courseName}}</div>
     <div class="text">
      <span class="course" :style="{color:color[0],backgroundColor:color[1]}">{{item.courseTypeValue}}</span>
      <span class="courseNum">{{item.totalhours}}课时</span>
    </div>
    <div class="text">
    <priceFormate class="price" :value="item.coursePrice"></priceFormate>
      <span class="peopleNum">{{item.stuCourseNumber}}人在学</span>
    </div>
  </div>
  
</template>

<script>
import priceFormate from '@/components/price-formate'
export default {
  data(){
    return{
     defaultImg:require('@/assets/images/courseMr.png')
    }
  },
  props:{
      item:{
      type:Object,
      default:()=>{return {}}
    }
  },
  components: {priceFormate},
  computed: {
    color(data){
    var map ={"语文":["#8c10c1","#f3e7f8"],"数学":["#FF8B00","#fff3e5"],"英语":["#0ebcf8","#d6f5fe"],"物理":["#3ce299","#defaee"]}
    var tr = ''
    if(!!this.item.courseTypeValue){
      this.item.courseTypeValue.indexOf("语文")>-1 ?  tr = '语文' :''
    this.item.courseTypeValue.indexOf("数学")>-1 ?  tr = '数学' :''
    this.item.courseTypeValue.indexOf("英语")>-1 ?  tr = '英语' :''
    this.item.courseTypeValue.indexOf("物理")>-1 ?  tr = '物理' :''
     return map[tr] || ["#8c10c1","#f3e7f8"]
    }else{
      return map[tr] || ["#8c10c1","#f3e7f8"]
    }
    }
  },
  mounted(){  
    
  },
  methods:{
    
    goCourseDetail(courseId,schoolId){
     this.$router.push({
        name:"courseDetail",
    　　query:{
        courseId: courseId,
        schoolId:schoolId
      }
    }) 
    }
  },
};
</script>
<style scoped lang="less">
.box{
  background-color:#fff;
  width: 100%;
  min-height: 100px;
  border-radius: 3px;
  padding-bottom: 10px;
  float: left;
}
.box .imageClass{
  width: 100%;
  height: 75px;
  border-radius: 3px;
  margin:0 auto;
}
.box .imageClass /deep/.van-image__img{
 width: 100%;
  height: 75px;
  border-radius: 3px;
  display: block;
  
}
.box .courseName{
  min-height: 20px;
  line-height: 20px;
  font-size:15px;
font-family:PingFangSC-Regular,PingFang SC;
font-weight:400;
color:rgba(32,36,42,1);
  margin:10px 3px 0;
  word-break:break-all;
}
.box .text{
  margin:0 3px;
  min-height: 20px;
  color: #5B6066;
  font-size: 12px;
  float: left;
}
.box .text .course{
  font-size:10px;
font-family:PingFangSC-Regular,PingFang SC;
  max-width: 45%;
  border-radius: 3px;
  padding: 3px 8px;
  float: left;
  word-wrap: break-word;
  word-break: normal;
  margin:12px 12px 0 0;
}
.box .text .courseNum{
  float: left;
  line-height: 20px;
  text-align: left;
  word-wrap: break-word;
  word-break: normal;
   margin-top:12px;
}
.box .text .price{
  color: #FE3E23;
  font-size: 14px;
  font-weight: 600;
  margin:12px 12px 0 0;
  float: left;
  word-wrap: break-word;
  word-break: normal;
}
.box .text .peopleNum{
   float: left;
  text-align: left;
  word-wrap: break-word;
  word-break: normal;
   margin-top:12px;
}
</style>