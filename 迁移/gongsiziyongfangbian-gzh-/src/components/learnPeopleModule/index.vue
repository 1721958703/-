
<template>
  <div class="box" >
  <van-divider content-position="center" dashed :style="{ color: '#2A2E31',fontSize: '14px' }" >{{userList.totalCount}}人正在学习</van-divider>
  <div class="user" v-for="(item,index) in userList.list" :key="index">
    <van-image fit="cover" width="40" height="40" v-if="index<12" class="userImg" :src="item.studentImage|| defaultImg" >
      <template v-slot:loading>
    <van-loading type="spinner" size="20" />
  </template>
</van-image>
  </div>
</div>
</template>

<script>

export default {
  data() {
    return {
     defaultImg:require('@/assets/images/head.png'),
    };
  },
   props:{
      userList:{
      type:Object,
      default:()=>{return {}}
    }
  },
  components: {
   
  },
  computed: {},
  mounted() {},
  methods: {
    
  }
};
</script>
<style scoped lang="less">
/* pages/gradeDetail/learnPeople/learnPeople.wxss */
.box{
  min-height: 80px;
  background-color: #fff;
  margin: 10px 0;
  padding:10px 20px 0;
}
.box .user{
  width: 16.5%;
  display: inline-block;
}
.box .user .userImg{
  height:40px ;
  width: 40px;
}
.box .user /deep/.van-image{
  height:40px ;
  width: 40px;
  border-radius: 50%;
  display: block;
  margin: 0 auto 10px;
  overflow: hidden;
}
</style>