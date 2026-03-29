
<template>
  <div class="courseBox">
      <div  style=' position: sticky; top:0;z-index:9999;'>
          <van-search
          v-model="value"
          input-align="center"
          shape="round"
          background="#fff"
          show-action
          maxlength="30"
          placeholder="输入关键字搜索热门课程"
         @search="getSearch"
        >
        <template #action>
          <div v-if="value!=''" @click="getSearch" style="color:#8F8F8F;">搜索</div>
        </template>
        </van-search>
      </div>
      <div style="height:10px;width:100%;background-color:#F4F5F7;"></div>
<div style="background-color: #fff;padding-top:10px;">

        <!-- 搜索后列表 -->
  <van-list
        v-model="loading1"
        :finished="finished1"
        finished-text="没有更多了"
        :error.sync="error1"
        error-text="请求失败，点击重新加载"
        :immediate-check="false"
        @load="getSearchCourseList"
        >
        <courseModuleTwo v-for="item in courseList" :key='item.courseId' :item='item'></courseModuleTwo>
        </van-list>
</div>
 
</div>
</template>

<script>
import courseModuleTwo from '@/components/courseModuleTwo'
import {getSearchCourseList}  from '@/API/found'
export default {
  data() {
    return {
    finished1:false,
    loading1:false,
    error1:false,
    value:'',
    searchpageNum:1,
    pageSize:10,
    courseList:[]
    };
  },
  components: {
   courseModuleTwo
  },
  computed: {},
  mounted() {
    this.getSearchCourseList()
  },
  methods: {
    // 搜索按钮
    getSearch(){
      this.finished1=false
        this.loading1=false
        this.error1=false
        this.searchpageNum=1
    document.documentElement.scrollTop=0
      this.getSearchCourseList()
    },
    //获取搜索课程
    async getSearchCourseList(){
      var params = {
        pageSize:this.pageSize,
        pageNum:this.searchpageNum,
        courseName:this.value,
        schoolId:this.$store.state.user.userInfo.schoolId,
        customerId:this.$store.state.user.userInfo.customerId
      }
      this.loading1 = true;
      this.error1 = false;
      const res = await getSearchCourseList(params)
      
      if(res && res.rsCode=='AAAAAAA'){
        let resList =  res.data.list  //接口返回数据
        let dataList = this.courseList // 此时的data数据
        let endList = []
        let finished = false
        if(this.searchpageNum == 1){
          endList = resList
        }else{
          endList = dataList.concat(resList)
        }
        if(resList.length < this.pageSize){
          finished = true
        }
        this.courseList=endList
         this.searchpageNum++
         this.finished1=finished
        this.loading1 = false;
        this.error1 = false;
      }else{
        this.$toast(res.rsMsg||'请求失败');
      this.finished1 = false;
        this.loading1 = false;
        this.error1 = true;
      }
    },
    
  }
};
</script>
<style scoped lang="less">
.courseBox{
   background-color: #fff;
  height: 100%;
}
</style>