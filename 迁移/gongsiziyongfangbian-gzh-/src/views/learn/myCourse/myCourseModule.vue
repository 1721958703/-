<template>
<div class="myCourseBox">
    <van-image class="left-img" width="74" height="60" fit="cover" :src="item.courseImage || defaultImg" >
      <template v-slot:loading>
        <van-loading type="spinner" size="20" />
      </template>
    </van-image>
    
      <div class="right">
        <span class="courseName">{{item.courseName}}</span>
        <van-progress :percentage="item.learnProcess" color="#FF9F00" stroke-width="4" class="progress" :show-pivot="false"/>
        <div v-if="state==0" class="progressText">已学：{{item.learnProcess}}%</div>
         <div v-if="state==2" class="progressText">
          <span>已学完</span>
          <span style="margin-left:12px;">{{item.courseExpiryTime}}</span>
         </div>
      </div>
    </div>

</template>
<script>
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
    },
    state:{
      default:0,
    },
  },
    components: {
     
  },
  computed: {},
  mounted(){},
  methods:{}
}
</script>
<style scoped lang="less">
.myCourseBox{
  width: 100%;
  min-height: 86px;
  background-color: #fff;               
  margin-top: 12px;
  border-radius:4px;
  display: flex;
}
.myCourseBox .left-img{
  height: 60px;
  width: 74px;
  border-radius: 2px;
  margin: auto 12px;
}
.myCourseBox /deep/.van-image__img{
  border-radius: 2px;
 
}
.myCourseBox .right{
  flex:1;
  min-height: 66px;
  margin:13px 12px 13px 0;
}
.myCourseBox .right .courseName{
  min-height: 20px;
  line-height: 20px;
  font-size: 16px;
  color: #5B6066;
   word-break: break-all;
}
.myCourseBox .right .text{
  display: flex;
  font-size: 12px;
  color: #8F8F8F;
  min-height: 20px;
  line-height: 20px;
}
.myCourseBox .progress{
  width: 90%;
  margin:14px 0 8px;
}
.myCourseBox .progressText{
  color: #91959A;
  font-size:10px;
}
.myCourseBox .date{
  font-size: 12px;
  color: #8F8F8F;
  margin-right: 10px;
}
.myCourseBox .over{
  font-size: 12px;
  color: #3678AC;
}
</style>