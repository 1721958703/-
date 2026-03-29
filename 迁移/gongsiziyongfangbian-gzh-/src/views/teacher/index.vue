
<template>
  <!--pages/teacher/teacher.wxml-->
<!-- 更多教师 -->
<div class="teacherBox">
    <div  style=' position: sticky; top:0;z-index:9999;'>
          <van-search
          v-model="value"
          input-align="center"
          shape="round"
          background="#fff"
          show-action
          maxlength="30"
          placeholder="输入关键字搜索热门教师"
         @search="getSearch"
        >
        <template #action>
          <div v-if="value!=''" @click="getSearch" style="color:#8F8F8F;">搜索</div>
        </template>
        </van-search>
      </div>
<div>
    <div style="height:10px;width:100%;background-color:#F4F5F7;"></div>
        <!-- 搜索后列表 -->
  <van-list
        v-model="loading1"
        :finished="finished1"
        finished-text="没有更多了"
        :error.sync="error1"
        error-text="请求失败，点击重新加载"
        :immediate-check="false"
        @load="getSearchTeacherList1"
        >
       <div class="box" v-for='item in teacherList' :key='item.teacherId' @click="goTeacherDetail(item.teacherName,item.teacherId,item.schoolId)">
        <div class="imgBox">
        <van-image v-if="item.sex==0" fit="cover" width="60" height="60" class="left-img" :src="item.teacherImage||defaultManImg">
           <template v-slot:loading>
            <van-loading type="spinner" size="20" />
          </template>
        </van-image>
        <van-image v-else fit="cover" width="60" height="60" class="left-img" :src="item.teacherImage||defaultWomanImg">
           <template v-slot:loading>
            <van-loading type="spinner" size="20" />
          </template>
        </van-image>
        </div>
        <div class="right">
        <div class="teacher">
            <span class="teacherName">{{item.teacherName}}</span>
            <span class="gradeGroup">{{item.departmentName}}</span>
            <span class="teachDate">{{item.teacherYears}}年教龄</span>
        </div>
        <span class="teacherNum textcom">教师证编号： {{item.teacherAuthCode}}</span>
        <span class="schoolName textcom">{{item.schoolName}}</span>
        </div>
        <van-icon name="arrow" color="#3e3e3e" style="margin-right:15px;" />
    </div>
    </van-list>
  
</div>
 
</div>

</template>

<script>
import {getSearchTeacherList}  from '@/API/teacher'
export default {
  data() {
    return {
      defaultWomanImg:require('@/assets/images/teacherWoman.png'),
      defaultManImg:require('@/assets/images/teacherMan.png'),
        finished1:false,
        loading1:false,
        error1:false,
        value:'',
        searchpageNum:1,
        pageSize:10,
        teacherList:[]
    };
  },
  components: {
   
  },
  computed: {},
  mounted() {
      this.getSearchTeacherList1()
  },
  methods: {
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
    
        // 搜索按钮
    getSearch(){
       this.finished1=false
        this.loading1=false
        this.error1=false
        this.searchpageNum=1
    document.documentElement.scrollTop=0
        this.getSearchTeacherList1()
    },
    //搜索教师
    async getSearchTeacherList1(){
    
    var params = {
        pageSize:this.pageSize,
        pageNum:this.searchpageNum,
        teacherName:this.value,
        schoolId:this.$store.state.user.userInfo.schoolId,
        customerId:this.$store.state.user.userInfo.customerId
    }
    this.loading1 = true;
    this.error1 = false;
    const res = await getSearchTeacherList(params)
    if(res && res.rsCode=='AAAAAAA'){
        let resList =  res.data.list  //接口返回数据
        let dataList = this.teacherList // 此时的data数据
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
        this.teacherList=endList
        this.searchpageNum++
        this.finished1=finished
        this.loading1 = false;
        this.error1 = false;
    }else{
            this.finished1 = false;
            this.loading1 = false;
            this.error1 = true;
    }
    },
  }
};
</script>
<style scoped lang="less">
/* pages/teacher/teacher.wxss */
.teacherBox{
  background-color: #fff;
  height: 100%;
}
.box{
  width: 100%;
  min-height: 70px;
  background-color: #fff;
  display: flex;
  padding: 10px 0;
}
.box .imgBox{
  width: 70px;
  height: 70px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.box .imgBox /deep/.van-image{
  height: 60px;
  width: 60px;
  border-radius: 50%;
  display: block;
  overflow: hidden;
}
.box .right{
  flex: 1;
  min-height: 60px;
  margin-left:10px;
}
.box .right .teacher{
  display: flex;
  min-height: 15px;
  line-height: 15px;
  margin-top: 5px;
}
.box .right .teacher .teacherName{
  font-size: 15px;
  color: #20242A;
  font-family:PingFangSC-Regular,PingFang SC;
  margin:3px 15px 10px 0;
  max-width: 150px;
  word-wrap: break-word;
  word-break: normal;
}
.box .right .teacher .gradeGroup{
  color: #5B6066;
  font-size: 13px;
  margin-right: 5px;
}
.box .right .teacher .teachDate{
  flex:1;
  color: #5B6066;
  font-size: 13px;
}
.box .right .text{
  display: flex;
  font-size: 12px;
  color: #91959A;
  min-height: 12px;
  line-height: 12px;
}
.box .right .textcom{
  height: 12px;
  line-height: 12px;
  font-size: 12px;
  color:#91959A;
  display: block;
  margin-bottom: 8px;
}
.van-icon-arrow{
  margin: auto 16px;
}
</style>