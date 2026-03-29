
<template>
<div class="box">
  <div class="teacher" v-for="item in teacherList" :key="item.teacherId" @click="goTeacherDetail(item.teacherName,item.teacherId,item.schoolId)">
    <van-image v-if="item.sex==0" fit="cover" width="45" height="45" class="teacherImg" :src="item.teacherImage||defaultManImg">
      <template v-slot:loading>
    <van-loading type="spinner" size="20" />
  </template>
</van-image>
<van-image v-else fit="cover" width="45" height="45" class="teacherImg" :src="item.teacherImage||defaultWomanImg">
      <template v-slot:loading>
    <van-loading type="spinner" size="20" />
  </template>
</van-image>
    <span class="teacherName">{{item.teacherName}}</span>
  </div>
</div>
</template>

<script>

export default {
  data(){
    return{
      defaultWomanImg:require('@/assets/images/teacherWoman.png'),
      defaultManImg:require('@/assets/images/teacherMan.png')
    }
  },
   props:{
       teacherList:{
        type:Array,
        default:()=>{return []}
        }

  },
  components: {},
  computed: {
    
  },
  mounted(){
    
  },
  methods:{
   // 跳转到教师详情
    goTeacherDetail(teacherName,teacherId,schoolId){
        this.$router.push({
            name:"teacherDetail",
        　　query:{
            teacherName: teacherName,
            teacherId:teacherId,
            schoolId:schoolId
        }
        }) 
    },
  },
};
</script>
<style scoped lang="less">
/* pages/found/teacherModule/teacherModule.wxss */
.box{
  width: 100%;
  background-color: #fff;
  display: block;
 
}
.box .teacher{
  width: 20%;
  min-height:60px;
  display: inline-block;
  vertical-align: top;
}
.box .teacher /deep/.van-image {
  height: 45px;
  width: 45px;
  border-radius: 50%;
  display: block;
  margin:10px auto 0;
  overflow: hidden;
}
.box .teacher .teacherName{
  display: block;
  text-align: center;
  font-size: 14px;
 color: #20242A;
  font-family:PingFangSC-Regular,PingFang SC;
  margin-top: 3px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;

}
</style>