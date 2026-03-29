
<template>
    <div class="wrap">
<div class="box" @click="goCourseDetail(item.courseId,item.schoolId)">
  <van-image fit="cover" width="128" height="85" class="left-img" :src="item.courseImage||defaultImg" >
    <template v-slot:loading>
    <van-loading type="spinner" size="20" />
  </template>
</van-image>
  <div class="right">
    <span class="courseName">{{item.courseName}}</span>
    <div class="text">
      
      <span class="peopleNum">{{item.stuCourseNumber}}人在学习</span>
    </div>
    <div class="text">
     <span class="courseNum">{{item.totalhours}}课时</span> 
    <priceFormate class="price" :value="item.coursePrice"></priceFormate>
      <!-- <div class="btn">报名</div> -->
    </div>
  </div>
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
  components: {},
  computed: {
   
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
/* pages/courseModule/courseModule.wxss */
.box{
  width: 100%;
  min-height: 85px;
  display: flex;
  margin-bottom: 15px;
}
.box /deep/.van-image{
  height: 84px;
  width: 128px;
  margin: 0 12px 0 16px;
  border-radius: 3px;
  overflow: hidden;
}
.box .right{
  flex: 1;
  min-height: 85px;
  margin-right:16px;
}
.box .right .courseName{
  min-height: 16px;
  line-height: 16px;
  font-size:16px;
font-family:PingFangSC-Regular,PingFang SC;
  color: #20242A;
  margin: 6px 0 12px 0;
  display: block;
  word-break:break-all;
}
.box .right .text{
  display: flex;
  font-size: 12px;
  color: #888888;
  min-height: 12px;
  line-height: 12px;
  
}
.box .right .courseNum{
  color: #FE3E23;
  font-size: 15px;
  line-height: 15px;
  font-weight: 500;
  margin-right: 10px;
}
.box .right .peopleNum{
  flex: 1;
  margin-bottom:16px;
}
.box .text .price{
  flex: 1;
  color: #FE3E23;
  font-size: 15px;
  line-height: 15px;
  font-weight: 500;
}
.box .text .btn{
  background-color:#f6910c;
  color: #fff;
  padding: 5px 10px;
  line-height: 20px;
  border-radius: 5px;
}

</style>