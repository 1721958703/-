
<template>
    <!--pages/nearSchool/nearSchool.wxml-->
<div class="schoolBox">
    <div  style=' position: sticky; top:0;z-index:9999;'>
          <van-search
          v-model="value"
          input-align="center"
          shape="round"
          background="#fff"
          maxlength="30"
          show-action
          placeholder="搜索学校"
         @search="onSearch"
        >
        <template #action>
          <div v-if="value!=''" @click="onSearch" style="color:#8F8F8F;">搜索</div>
        </template>
        </van-search>
      </div>
<!-- 附近学校 -->
<div class="listBox">
<div class="box" v-for='item in list' :key='item.schoolId' @click="goSchoolDetail(item.schoolId,item.schoolName)">
  <van-image class="left-img imageClass" height="105" width="110" fit="cover" :src="item.schoolImg||defaultImg">
    <template v-slot:loading>
    <van-loading type="spinner" size="20" />
  </template>
</van-image>
  <div class="right">
      <div class="schoolName">{{item.schoolName}}</div>
      <div class="distance">距离：{{item.distance}}km</div>
      <div class="text">{{item.schoolAddress}}</div>
      <div class="phoneNum">电话：{{item.schoolPhone}}</div>
  </div>
</div>
</div>
 
</div>
</template>

<script>
import {getSearchSchoolList } from '@/API/school'
export default {
  data(){
    return{
      defaultImg:require('@/assets/images/schoolMr.png'),
    value:'',
    list:[]
    }
  },
  components: {},
  computed: {
    
  },
  mounted(){
    this.getSearchSchoolList()
  },
  methods:{
    //点击手机键盘搜索时触发
  onSearch(){
   document.documentElement.scrollTop=0
    this.getSearchSchoolList()
  },
  //跳转到学校详情
    goSchoolDetail(schoolId,schoolName){
        this.$router.push({
            name:"schoolDetail",
        　　query:{
            schoolId: schoolId,
            schoolName: schoolName
          }
        }) 
    },
 
  //搜索学校
  async getSearchSchoolList(){
    this.list=[]
     const toast = this.$toast.loading({
          duration: 0, // 持续展示 toast
          forbidClick: true,
          message: "加载中"
        });
    var params = {
      "schoolName":this.value,
      "positionX":this.$store.state.user.userInfo.latitude,
       "positionY":this.$store.state.user.userInfo.longitude
    }
     const res = await getSearchSchoolList(params)
       toast.clear();
     if(res && res.rsCode=='AAAAAAA'){
        this.list= res.data.list
     }else{
        this.$toast(res.rsMsg||'请求失败');
     }
  },
 
  },
};
</script>
<style scoped lang="less">
/* pages/nearSchool/nearSchool.wxss */

.schoolBox .van-search__content{
  background-color: #F4F5F7;
}
.listBox {padding: 0 16px;}
.schoolBox .box{
  width: 100%;
  min-height: 133px;
  display: flex;
  margin-top: 12px;
  background-color: #fff;
  border-radius: 3px;
}
.schoolBox .box .left-img {
  height: 105px;
  width: 110px;
  margin: auto 12px;
  border-radius: 3px;
}
.schoolBox .box /deep/.van-image__img{
  border-radius: 3px;
}
.schoolBox .box .right{
  flex: 1;
  min-height: 60px;
  margin:14px 12px 14px 0;
  /* display: flex;
  align-items: center; //上下
  justify-content: center; //左右 */

}

.schoolBox .box .right .schoolName{
  font-size: 17px;
  color: #20242A;
  line-height: 17px;
  margin:7px 0 14px;
  font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
}
.schoolBox .box .right .distance{
  color: #91959A;
  font-size: 12px;
  line-height: 12px;
  margin-bottom:10px;
}
.schoolBox .box .right .text{
  min-height: 14px;
  line-height: 14px;
  font-size: 14px;
  margin-bottom:10px;
  color: #5B6066;
}
.schoolBox .box .right .phoneNum{
   min-height: 14px;
  line-height: 14px;
  font-size: 14px;
  color:#FF9F00;
  font-family:PingFangSC-Regular,PingFang SC;
}
</style>