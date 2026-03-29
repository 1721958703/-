
<template>
    <div class="wrap">
       <!--pages/found/found.wxml-->
      <div class="foundBox">
        <template v-for="item in homeList" >
          <div v-if="item.functionCode==100&&item.state==0" :key="item.functionCode" style=' position: sticky; top:0;z-index:9999;'>
            <van-search
            v-model="value"
            input-align="center"
            shape="round"
            show-action
            maxlength="30"
            placeholder="搜索课程"
          @search="onSearch"
          >
          <template #action>
            <div v-if="value!=''" @click="onSearch" style="color:#8F8F8F;">搜索</div>
          </template>
          </van-search>
        </div>
      </template>
      <!-- 轮播 -->
      <div style="padding:0 16px;">
        <div v-for="homeitem in homeList" :key="homeitem.functionCode">
        <div v-if="homeitem.functionCode==101&&homeitem.state==0" class="page-section page-section-spacing swiper">
          <van-swipe class="my-swipe imgswiper" indicator-dots="true" autoplay="false" interval="5000" duration="500" indicator-color="rgba(255, 255, 255, .3)" indicator-active-color="#fff">
              <van-swipe-item v-for="item in adpicList" :key="item.adpicId">
                <van-image class="img" fit="cover" width="100%" height="160" :src="item.adpicUrl">
                  <template v-slot:loading>
                    <van-loading type="spinner" size="20" />
                  </template>
                </van-image>
             </van-swipe-item>           
          </van-swipe>
        </div>
        <!-- 附近学校 -->
        <div v-if="homeitem.functionCode==102&&homeitem.state==0" class="com nearschool">
          <titleModule :to="to" :isLink="isLink" :name="newTitle"></titleModule>
          <nearSchoolModule :list='list'></nearSchoolModule>
        </div>
        <!-- 推荐课程 -->
        <div v-if="homeitem.functionCode==103&&homeitem.state==0" class="com course">
        <titleModule to="/course" :isLink="true" name="推荐课程"></titleModule>
        <div v-for='i in courseList' :key='i.courseId' class="courseModule">
        <courseModule :item='i'></courseModule>
        </div>
        <div class="clear"></div>
        </div>
        <!-- 推荐班级 -->
        <div v-if="homeitem.functionCode==104&&homeitem.state==0" class="com grade">
        <titleModule to="/grade" :isLink="true" name="推荐班级"></titleModule>
        <gradeModule v-for='item in gradeList' :key='item.classId' :item='item'></gradeModule>
        </div>
        <!-- 推荐教师 -->
        <div v-if="homeitem.functionCode==200&&homeitem.state==0" class="com grade">
        <titleModule to="/teacher" :isLink="true" name="推荐教师"></titleModule>
        <teacherModule :teacherList="teacherList"></teacherModule>
        </div>
        </div>
      </div> 
      
      <!-- 悬浮拖拽 -->
      <!-- <div class="move-div" style=" top:{{top}}px;left:{{left}}px;" catchtouchmove="setTouchMove">
          <van-icon name="shopping-cart-o" info="99+" size="30" color="#8F8F8F"/>
      </div> -->
      </div>

    </div>
</template>

<script>
import {getAdpicList,getNearSchoolList,getRecommandCourseList,getTeacherList,getClassesList,getHomePageSetList} from '@/API/found'
import nearSchoolModule from '@/components/nearSchoolModule'
import courseModule from '@/components/courseModule'
import teacherModule from '@/components/teacherModule'
import gradeModule from '@/components/gradeModule'
import titleModule from '@/components/titleModule'
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'

export default {
  name:'found',
  data(){
    return{
   value:'',
    active: '/pages/found/found',
    left: 20,
    top: 500,
    windowWidth:'',
    windowHeight:'',
    adpicList:[],
    pageNum:1,
    pageSize:10,
    list:[],
    courseList:[],
    gradeList:[],
    teacherList:[],
    homeList:[],
    to:''
    }
  },
  components: {
      nearSchoolModule,
      titleModule,
      courseModule,
      teacherModule,
      gradeModule
  },
  computed: {
    newTitle(){
      var customerId =  this.$store.state.user.userInfo.customerId
        return customerId ? "我的学校":'附近学校'
    },
    isLink(){
      var customerId =  this.$store.state.user.userInfo.customerId
        return customerId ? false:true
    }
  },
  activated(){
    this.getHomePageSetList()
    // this.getRecommandCourseList()
    // this.getTeacherList()
    // this.getClassesList()
    // if(sessionStorage.lat||this.$store.state.user.userInfo.customerId){
    //   this.getNearSchoolList();  //直接获取学校
    // }else{
    //  this.getMyLocation() //获取地理位置后 获取学校
    // }
   
  },
  methods:{
    getMyLocation() {
      var _this = this
      window.addEventListener('message',_this.getLocation,false)
      var node =  document.getElementById("geoPage")
      node.contentWindow.postMessage('getLocation.robust', '*');
       setTimeout(()=>{
          node.contentWindow.postMessage('getLocation.robust', '*');
       },2000); //2s 第一次失败后 可以快速进行一次 ， 逻辑是第一次成功后 不会请求后续接口
      setTimeout(()=>{
          node.contentWindow.postMessage('getLocation.robust', '*');
       },6000); //6s为推荐值，业务调用方可根据自己的需求设置改时间，不建议太短
    },
   getLocation(event){
       var loc = event.data
       if(loc  && loc.module == 'geolocation' && !sessionStorage.lat){
         var position = {
           lat:loc.lat,
           lng:loc.lng
         }
         sessionStorage.lat = position.lat || ''
         sessionStorage.lng = position.lng || ''
         this.showPosition(position)
       }
    },
  //点击手机键盘搜索时触发搜索课程
  onSearch() {
     if(!!this.value){
       this.$router.push({
        name:"courseSearch",
    　　query:{
        searchVal: this.value
      }
    }) 
      
     }
    
  },
  //主页配置
async getHomePageSetList(){
  var userInfo = this.$store.state.user.userInfo
  var schoolid = userInfo.schoolId || "0"
  var params = {
    schoolId : schoolid,
    customerId:this.$store.state.user.userInfo.customerId
  }
   const res = await getHomePageSetList(params)
   if(res && res.rsCode=='AAAAAAA'){
     
    this.homeList= res.data.list
    for(let i in res.data.list){
      
      if(res.data.list[i].functionCode==101){
        this.getAdpicList()
      }else if(res.data.list[i].functionCode==102&&(sessionStorage.lat||userInfo.customerId)){
          this.getNearSchoolList();
      }else if(res.data.list[i].functionCode==102&&!sessionStorage.lat&&!userInfo.customerId){
           this.getMyLocation() //获取地理位置后 获取学校
      }else if(res.data.list[i].functionCode==103){
        this.getRecommandCourseList()
      }else if(res.data.list[i].functionCode==104){
        this.getClassesList()
      }else if(res.data.list[i].functionCode==200){
        this.getTeacherList()
      }
    }
    
   }else{
   this.$toast(res.rsMsg||'请求失败');
   }
},
   //获取轮播图图片
    async getAdpicList(){
      var schoolid = this.$store.state.user.userInfo.schoolId || "0"
      var params = {
        schoolId :"0",
        customerId:this.$store.state.user.userInfo.customerId
      }
          var rand = getUUID()
    var newParams = getEncryptData(params, rand)
      const res = await getAdpicList(newParams)
      if(res && res.rsCode=='AAAAAAA'){
        this.adpicList= res.data.list
      }else{
        this.$toast(res.rsMsg||'请求失败');
      }
    },
    showPosition(position) {
        //console.log("position",position);
        var userInfo = this.$store.state.user.userInfo
        userInfo.latitude = position.lat
        userInfo.longitude = position.lng
        this.$emit('user/userInfo',userInfo)
         this.getNearSchoolList()
    },
  
    //获取附近学校
    async getNearSchoolList(){
      
       let { userInfo } =this.$store.state.user;
       if(!!userInfo.studentId){  
         userInfo.firstFlag = false
          this.$store.commit('user/updateUserInfo',userInfo)
         this.to=""
         var params = {
          "schoolId":this.$store.state.user.userInfo.schoolId,
          "customerId":this.$store.state.user.userInfo.customerId
        }
       }else{
         this.to="/nearSchool"
          userInfo.firstFlag = true
          this.$store.commit('user/updateUserInfo',userInfo)
        var params = {
          "positionX":this.$store.state.user.userInfo.latitude,
          "positionY":this.$store.state.user.userInfo.longitude ,
          "schoolId":this.$store.state.user.userInfo.schoolId,
          "dis":100,
          "customerId":this.$store.state.user.userInfo.customerId
        }
       }
       
      const res = await getNearSchoolList(params)
     // console.log(res)
      if(res && res.rsCode=='AAAAAAA'){
          this.list= res.data.list.slice(0,2)
      }else{
        this.$toast(res.rsMsg||'请求失败');
      }
    },
    //获取推荐课程
    async getRecommandCourseList(){
      var params = {
        "pageSize":2,
        "pageNum":this.pageNum,
        "schoolId":this.$store.state.user.userInfo.schoolId,
        "customerId":this.$store.state.user.userInfo.customerId,
        "isRecommand":1//是否推荐1推荐
      }
      var rand = getUUID()
      var newParams = getEncryptData(params, rand)
      const res = await getRecommandCourseList(newParams)
      // console.log("11",res)
      if(res && res.rsCode=='AAAAAAA'){
         var resData = getSimpDecryptData(res.data)
          this.courseList= resData.list
      }else{
        this.$toast(res.rsMsg||'请求失败');
      }
    },
    //获取推荐教师
    async getTeacherList(){
      var params = {
        "pageSize":5,
        "pageNum":this.pageNum,
        "schoolId":this.$store.state.user.userInfo.schoolId,
        "customerId":this.$store.state.user.userInfo.customerId,
        "isRecommand":1//是否推荐1推荐
      }
      var rand = getUUID()
      var newParams = getEncryptData(params, rand)
      const res = await getTeacherList(newParams)
      if(res && res.rsCode=='AAAAAAA'){
         var resData = getSimpDecryptData(res.data)
          this.teacherList = resData.list
         
      }else{
        this.$toast(res.rsMsg||'请求失败');
      }
    },
    //获取推荐班级
    async getClassesList(){
      var params = {
        "pageSize":2,
        "pageNum":this.pageNum,
        "schoolId":this.$store.state.user.userInfo.schoolId,
        "customerId":this.$store.state.user.userInfo.customerId,
        "isRecommand":1//是否推荐1推荐
      }
        var rand = getUUID()
  var newParams = getEncryptData(params, rand)
      const res = await getClassesList(newParams)
      // console.log(res)
      if(res && res.rsCode=='AAAAAAA'){
         var resData = getSimpDecryptData(res.data)
          this.gradeList= resData.list
      }else{
        this.$toast(res.rsMsg||'请求失败');
      }
    },
  },
  
  beforeDestroy(){
    window.removeEventListener('message',this.getLocation)
  },
};
</script>
<style scoped lang="less">
/* pages/found/found.wxss */
.foundBox{
  margin-bottom: 30px;
}
.foundBox .imgswiper{
  height: 160px;
  width: 100%;
  margin-top: 7px;
}
.foundBox .imgswiper .img{
  height: 160px;
  width: 100%;
  border-radius: 3px;
  overflow: hidden;
}
.foundBox .move-view{
  position: fixed;
  top:500px;
  left: 20px;
}
.foundBox .van-search__content{
  background-color: #EAEBEF;
}
/* .foundBox .van-search{
  padding-left:0 ;
} */
.foundBox .com{
  background-color: #fff;
  border-radius: 3px;
  padding:10px 0;
  margin-top: 16px;
}
.foundBox .courseModule{
  width: 45%;
  float: left;
  margin-top: 10px;
}
.foundBox .courseModule:nth-child(odd){
  float: right;
  margin-right: 10px;
}
.foundBox .courseModule:nth-child(even){
  float: left;
  margin-left: 10px;
}
.clear{clear:both}
</style>