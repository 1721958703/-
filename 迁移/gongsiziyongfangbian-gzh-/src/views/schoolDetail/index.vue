
<template>
<div class="schoolDetailBox">

<!-- 轮播 -->
<div class="page-section page-section-spacing swiper">
     <van-swipe indicator-dots="true" indicator-color="rgba(255, 255, 255, .3)" indicator-active-color="#fff"
        autoplay="true" interval="5000" duration="500" class="imgswiper">
        <van-swipe-item>
        <van-image fit="cover" class="imgCustom schoolimg" :src="schoolImg||defaultImg" >
          <template v-slot:loading>
            <van-loading type="spinner" size="20" />
          </template>
        </van-image>
        </van-swipe-item> 
         <!-- <van-swipe-item>
        <van-image fit="cover" class="imgCustom schoolimg" :src="require('@/assets/images/school2.jpg')" />
        </van-swipe-item>            -->
    </van-swipe>
    </div>
<!-- 学校简介 -->
  <div class="schoolDetail">
    <div class="schoolName">{{schoolName}}</div>
    <div class="detail">{{schoolIntr}}</div>
  
   <div class="address">
    <van-image class="dwimg" :src="require('@/assets/images/dingwei.png')" />
   <span class="text">地址：{{schoolAddress}}</span>
   </div>
  </div>
  <!-- 最新资讯 -->
<div class="com">
  <div style="padding:0 4px 10px;">
    <titleModule :isLink="true" name="最新资讯" :to="`/allMessage?schoolId=${schoolId}`"></titleModule>
  </div>
 <div class="comBox">
  <newMessageModule :messageList="messageList" :className="false"></newMessageModule> 
 </div>
</div>
<!-- tab切换 -->
 <div class="com">
   <div style="padding:0 4px;">
      <titleModule :isLink="false" name="包含课程"></titleModule>
   </div>
    
    <van-tabs :active="-1" sticky @click="onChange" color="#8c10c1" title-active-color="#20242A" title-inactive-color="#91959A">
        
      <van-tab v-for="item in courseTypeList" :key="item.courseType" :title="item.courseTypeValue" :name="item.courseType"></van-tab>
  <div class="comBox">
      <van-list
        v-model="loading"
        :finished="finished"
        finished-text="没有更多了"
        :error.sync="error"
        error-text="请求失败，点击重新加载"
        :immediate-check="false"
        @load="getCourseDataList"
        >
        <courseModuleTwo v-for="i in courseList" :key='i.courseId' :item='i'></courseModuleTwo>
        </van-list>
    </div>
  </van-tabs>
   
  </div>
  <div class="callUs">
    <div class="callBtn" @click="call">联系我们</div>
  </div>
</div>

</template>

<script>
import newMessageModule from '@/components/newMessageModule'
import titleModule from '@/components/titleModule'
import courseModuleTwo from '@/components/courseModuleTwo'
import {getInfo,getNoticeList,getCourseType,getCourseList } from '@/API/school'
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
export default {
  data(){
    return{
    defaultImg:require('@/assets/images/schoolMr.png'),
    loading: false,
    finished: false,
    error:false,
    pageNum:1,
    pageSize:10,
    courseType:-1,
    schoolName:'',
    schoolAddress:'',
    schoolIntr:'',
    schoolPhone:'',
    schoolId:'',
    schoolImg:'',
    messageList:[],
    courseList:[],
    courseTypeList:[]
    }
  },
  components: {titleModule,courseModuleTwo,newMessageModule},
  computed: {
    
  },
  mounted(){
      document.title = this.$route.query.schoolName;
      this.schoolId=parseInt(this.$route.query.schoolId)
    this.getInfo()
    this.getCourseType()
    this.getCourseDataList()
    this.getNoticeList()
  },
  methods:{
    
  //获取学校详情
async getInfo(){
    var params = {
      "schoolId":parseInt(this.$route.query.schoolId),
      "customerId":this.$store.state.user.userInfo.customerId
    }
        var rand = getUUID()
    var newParams = getEncryptData(params, rand)
     const res = await getInfo(newParams)
     if(res && res.rsCode=='AAAAAAA'){
        var resData = getSimpDecryptData(res.data)
        this.schoolName= resData.schoolName
          this.schoolIntr=resData.schoolIntr
          this.schoolAddress=resData.schoolAddress
          this.schoolPhone=resData.schoolPhone
          this.schoolImg=resData.schoolImg
       
     }else{
       this.$toast(res.rsMsg||'请求失败');
     }
   },
   //课程类型
    async getCourseType(){
    var params = {
        "schoolId":parseInt(this.$route.query.schoolId),
        "customerId":this.$store.state.user.userInfo.customerId
    }
    const res = await getCourseType(params)
    if(res && res.rsCode=='AAAAAAA'){
        var list =[{'courseTypeValue':'全部','courseType':-1}]
        this.courseTypeList=list.concat(res.data.list)
       
    }else{
      this.$toast(res.rsMsg||'请求失败');
    }
    },
    //最新资讯
async getNoticeList(){
  var params = {
    "pageSize":10,
    "pageNum":1,
    "schoolId":parseInt(this.$route.query.schoolId),
    "customerId":this.$store.state.user.userInfo.customerId
  }
   const res = await getNoticeList(params)
   if(res && res.rsCode=='AAAAAAA'){
      this.messageList=res.data.list.slice(0,4)
   }else{
     this.$toast(res.rsMsg||'请求失败');
   }
},
     // tab切换
  async onChange(name, title) {
      this.loading=false
      this.finished=false
      this.error=false
    this.courseType=name
    this.pageNum=1
    this.courseList=[]
    this.getCourseDataList()
  },
  async getCourseDataList(){
    var params = {
      "pageSize":this.pageSize,
      "pageNum":this.pageNum,
      "schoolId":parseInt(this.$route.query.schoolId),
      "courseType":this.courseType,
      "customerId":this.$store.state.user.userInfo.customerId
    }
      this.loading = true;
      this.error = false;
     const res = await getCourseList(params)
     
     if(res && res.rsCode=='AAAAAAA'){
       var resList =  res.data.list  //接口返回数据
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
        this.pageNum++
       this.courseList=endList
        this.finished=finished
        this.loading = false;
          this.error = false;
     }else{
         this.finished = false;
          this.loading = false;
          this.error = true;
     }
  },
  call(){
    if(!this.schoolPhone){
      this.$toast('暂无联系方式')
    }else{
 window.location.href = "tel:" + this.schoolPhone;
    }
   
  },
    
    
  },
};
</script>
<style scoped lang="less">
/* pages/schoolDetail/schoolDetail.wxss */
.schoolDetailBox {
  padding-bottom: 60px;
}
.schoolDetailBox .swiper{
  height: 160px;
}
.schoolDetailBox .com{
  background-color: #fff;padding-top:10px;
  margin-bottom: 10px;
}
.schoolDetailBox .com .comBox{
  background-color: #fff;padding-bottom:10px;
}
.schoolDetailBox .imgCustom{
  width: 100%;
  height: 160px;
}
.schoolDetailBox .imgswiper{
  width: 100%;
  height: 160px;
}

.schoolDetailBox .imgswiper .schoolimg /deep/.van-image{
  height: 160px;
  width: 100%;
  border-radius: 15px 15px 0 0;
}
.schoolDetailBox /deep/.van-sticky{
    background-color: #fff;
    padding: 0 5px;
    margin-bottom:15px;
}
.schoolDetailBox .schoolDetail{
  min-height:80px;
  background-color: #fff;
  margin-bottom: 10px;
  padding: 18px 16px 0;
  font-size: 14px;
}
.schoolDetailBox .schoolDetail .schoolName{
  color: #20242A;
  font-size:18px;
font-family:PingFangSC-Medium,PingFang SC;
  margin-bottom: 14px;
  font-weight: 500;
}
.schoolDetailBox .schoolDetail .detail{
  color: #5B6066;
  font-family:PingFangSC-Regular,PingFang SC;
  line-height: 20px;
  margin-bottom: 16px;
}

.schoolDetailBox .schoolDetail .address{
  min-height: 50px;
  border-top: 1px solid #EFEFEF;
  line-height: 20px;
}
.schoolDetailBox .schoolDetail .text{
  color: #20242A;
  display: block;
  margin-top: 15px;
}
.schoolDetailBox .address .dwimg{
  width: 20px;
  min-height:50px;
  margin:15px 15px 0 0 ;
  float: left;
}
.schoolDetailBox .address /deep/.van-image__img{
  height: 20px;
}
.schoolDetailBox .schoolDetail .bottom{
  display: flex;
  line-height: 40px;
}
.schoolDetailBox .schoolDetail .bottom .phone{
  flex:1;
}
.schoolDetailBox .schoolDetail .bottom .van-icon{
  color: #7A7A7A;
}
/deep/.van-hairline--top-bottom::after{
border-width:0;
}
.schoolDetailBox .callUs{
  width: 100%;
  height: 52px;
  position: fixed;
  bottom: 0;
  left: 0;
background-color: #fff;
z-index: 999999999;
}
.schoolDetailBox .callUs .callBtn{
   width: 116px;
  height: 42px;
  margin:5px 16px 5px 0 ;
  float: right;
  text-align: center;
  line-height: 42px;
  color: #fff;
  background-color: #FF7226;
  border-radius: 22px;
}
</style>