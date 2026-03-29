<template>
<!-- tab切换学习中和已学完 -->
<div class="box">

<van-tabs sticky swipe-threshold='4' color="#B52AF1" title-active-color="#B52AF1" title-inactive-color="#91959A" line-width="60" @click="onClick">
  <van-tab name="0" title="学习中"></van-tab>
  <van-tab name="2" title="已学完"></van-tab>
  <div style="padding:4px 16px;">
    <van-list
    v-model="loading"
    :finished="finished"
    finished-text="没有更多了"
    :error.sync="error"
    error-text="请求失败，点击重新加载"
    :immediate-check="false"
    @load="getMyCourseList"
    >
    <myCourseModule v-for="(item,index) in courseList" :item="item" :state="state" :key="index"/>
    </van-list>
   
  </div>
</van-tabs>
</div>
</template>
<script>
import myCourseModule from './myCourseModule'
import {getMyCourseList}  from '@/API/myStudy'
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
export default {
    data(){
        return{
             courseList:[],
            finished:false,
            loading:false,
            error:false,
            pageNum:1,
            pageSize:10,
            state:0
        }
    },
    components: {
     myCourseModule
  },
  computed: {},
  mounted(){
      this.getMyCourseList()
  },
  methods:{
      onClick(name, title) {
        this.state=name
        this.pageNum=1
        this.getMyCourseList()
     },
     //获取我的课程
    getMyCourseList(){
    var params = {
        pageSize:this.pageSize,
        pageNum:this.pageNum,
        schoolId:this.$store.state.user.userInfo.schoolId,
        studentId:this.$store.state.user.userInfo.studentId,
        learnState:this.state,
        customerId:this.$store.state.user.userInfo.customerId
    }
    this.loading = true;
    this.error = false;
        var rand = getUUID()
    var newParams = getEncryptData(params, rand)
    getMyCourseList(newParams).then(res=>{
    if(res && res.rsCode=='AAAAAAA'){
      var resData = getSimpDecryptData(res.data)
        var resList =  resData.list  //接口返回数据
        var dataList = this.courseList // 此时的data数据
        var endList = []
        var finished = false
        if(this.pageNum == 1){
        endList = resList
        }else{
        endList = dataList.concat(resList)
        }
        if(resList.length < this.pageSize){
        finished = true
        }
        this.courseList=endList
        this.pageNum++
        this.finished=finished
        this.loading = false;
        this.error = false;
    }else{
        this.$toast(res.rsMsg||'请求失败');
        this.finished = false;
        this.loading = false;
        this.error = true;
        }
        })
    }
  }
}
</script>
<style scoped lang="less">
.box{
  padding-bottom:16px;
}

</style>