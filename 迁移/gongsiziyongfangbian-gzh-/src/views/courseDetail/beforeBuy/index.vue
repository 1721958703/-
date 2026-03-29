
<template>
  <!--pages/courseDetail/beforeBuy/beforeBuy.wxml-->
<div class="beforeBuyBox">
  <van-image fit="cover" width="100%" height="150" class="courseimg" :src="infoList.courseImage||defaultImg">
    <template v-slot:loading>
    <van-loading type="spinner" size="20" />
  </template>
</van-image>
  <div class="top">
    <div class="title">
      <span class="gradeName">{{infoList.courseTypeValue}}</span>{{infoList.courseName}}
    </div>
    <div class="other">
      <span class="otherText">{{infoList.totalhours}}课时</span>
    </div>
    <div class="other">
     <priceFormate class="price" :value="infoList.coursePrice"></priceFormate>
      <span class="otherText" style="line-height:18px;">{{infoList.stuCourseNumber}}人在学习</span>
    </div>
  </div>
  <!-- 课程简介 -->
  <div class="com">
    <div style="padding:0 4px;">
      <titleModule :isLink="false" name="课程简介"></titleModule>
    </div>
    <div class="detail">{{infoList.courseIntr}}</div>
  </div>
  <div>
    <van-cell title="课程分类" :value="infoList.courseTypeValue" value-class="valueClass" title-style="color:#20242A;font-size:15px;"/>
    <van-cell title="有效期" :value="infoList.courseCreateTime+'~'+infoList.courseExpiryTime" value-class="valueClass" title-style="color:#20242A;font-size:15px;"/>
   <van-cell title="学校" :value="infoList.schoolName" value-class="valueClass" title-style="color:#20242A;font-size:15px;"/>
   <!-- <van-cell title="学校" :value="infoList.schoolName" is-link to="/pages/schoolDetail/schoolDetail?schoolName={{schoolname}}"/> -->
  </div>
   <!-- 推荐教师 -->
  <div class="com">
    <div style="padding:0 4px;">
      <titleModule :isLink="false" name="授课教师"></titleModule>
    </div>
    <div style="padding:0 12px;">
      <teacherModule :teacherList="teacherList"></teacherModule>
    </div>
  </div>
  <!-- 课程目录 -->
  <!-- <div class="com">
    <titleModule isLink="{{false}}" name="课程目录"></titleModule>
    <courseCatalogueModule courseCatalogList="{{courseCatalogList}}"></courseCatalogueModule>
  </div> -->
  <!-- 正在学习 -->
  <learnPeopleModule :userList="userList"></learnPeopleModule>
  <!-- 底部加入 -->
  <van-goods-action v-if="hasPlatform!='ios'&&$store.state.user.userInfo.type!=13">
  <van-goods-action-icon icon="cart-o" text="购物车" :info="shopNum" @click="goCart"/>
  <van-goods-action-button text="加入购物车" type="warning" @click="addCart"/>
  <van-goods-action-button text="立即购买" type="danger" @click="submit"/>
</van-goods-action>           
</div>

</template>

<script>
import priceFormate from '@/components/price-formate'
import titleModule from '@/components/titleModule'
import teacherModule from '@/components/teacherModule'
import learnPeopleModule from '@/components/learnPeopleModule'
import {getTeacherList,getChapter,getCourseStudentList,addCart,getCartList}  from '@/API/courseDetail'
import {getFeeUrl} from '@/API/shopCar'
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
export default {
  data() {
    return {
    teacherList:[],
    courseCatalogList:[],
    userList:{},
    shopNum:null,
    defaultImg:require('@/assets/images/courseMr.png')
    };
  },
   props:{
    courseId:{
      type:Number,
      default:0
    },
    schoolId:{
      default:0
    },
    infoList:{
      type:Object,
      default:()=>{return {}}
    }
   
  },
  components: {
   priceFormate,
   titleModule,
   teacherModule,
   learnPeopleModule
  },
  computed: {
    hasPlatform(){
      return this.$store.state.user.userInfo.platform
    },
    color(data){
     var map ={"语文":"#33cdfa","数学":"#facd4c"}
     return map[this.infoList.courseTypeValue] || "#33cdfa"
    }
  },
  mounted() {
      this.getTeacherList()
      this.getChapter()
      this.getCourseStudentList()
      this.getCartList()
  },
  methods: {
    
    //获取课程老师基本信息
    async getTeacherList(){
    var params = {
        "courseId":this.courseId,
        "schoolId":this.schoolId,
        "customerId":this.$store.state.user.userInfo.customerId
    }

    const res = await getTeacherList(params)
    // console.log("teacher",res)
    if(res && res.rsCode=='AAAAAAA'){
        this.teacherList=res.data.list
    }else{
       this.$toast(res.rsMsg||'请求失败');
    }
    },
    //获取课程章节信息
    async getChapter(){
    var params = {
        "courseId":this.courseId,
        "schoolId":this.schoolId,
        "customerId":this.$store.state.user.userInfo.customerId
    }
    const res = await getChapter(params)
    //  console.log(res)
    if(res && res.rsCode=='AAAAAAA'){
        this.courseCatalogList=res.data.chapterList
    }else{
      this.$toast(res.rsMsg||'请求失败');
    }
    },
    //获取课程学习人员
    async getCourseStudentList(){
    var params = {
        "courseId":this.courseId,
        "schoolId":this.schoolId,
        "customerId":this.$store.state.user.userInfo.customerId
    }
    const res = await getCourseStudentList(params)
    // console.log(res)
    if(res && res.rsCode=='AAAAAAA'){
        this.userList=res.data
    }else{
       this.$toast(res.rsMsg||'请求失败');
    }
    },
    //加入购物车
    async addCart(){
    if(!!this.$store.state.user.userInfo.customerId){
        var params = {
            "studentId":this.$store.state.user.userInfo.studentId,
            "courseId":this.courseId,
            "schoolId":this.schoolId,
            "customerId":this.$store.state.user.userInfo.customerId
        }
      var rand = getUUID()
    var newParams = getEncryptData(params, rand)
        const res = await addCart(newParams)
        if(res && res.rsCode=='AAAAAAA'){
            this.$toast('成功加入购物车')
            this.shopNum=this.shopNum+1
        }else{
           this.$toast(res.rsMsg||'请求失败')
        }
    }else{
        
       this.goReg()
        
    }
    },
    //购物车商品总数量
    async getCartList(){
    if(!!this.$store.state.user.userInfo.studentId){
        var params = {
            "studentId":this.$store.state.user.userInfo.studentId,
            "schoolId":this.schoolId,
            "customerId":this.$store.state.user.userInfo.customerId
        }
        var rand = getUUID()
        var newParams = getEncryptData(params, rand)
        const res = await getCartList(newParams)
        if(res && res.rsCode=='AAAAAAA'){
            this.shopNum=res.data.totalCount
        }else{
          //  this.$toast(res.rsMsg||'请求失败')
        }
    }
    },
    //结算按钮
    submit(){
    if(!!this.$store.state.user.userInfo.studentId){
    var items = []
    items.push(this.courseId)
    var params={
        "studentId":this.$store.state.user.userInfo.studentId,
        "schoolId":this.infoList.schoolId,
        "totalAmt":this.infoList.coursePrice,
        "payAmt":this.infoList.coursePrice,
        "orderType":1, //0购物车 1直接购买
        "remark":"",
        "courseIds":items,
        "type":1,
        "customerId":this.$store.state.user.userInfo.customerId
        } 
        const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
        });
    getFeeUrl(params).then(data=>{
        toast.clear();
        if(data&&data.rsCode=='AAAAAAA'){
            window.location.href=data.data.url
        }else{
           this.$toast(data.rsMsg||'请求失败')
        }
    })
    }else{
         this.goReg()
        }
    },
    //跳转到购物车
    goCart(){
    if(!!this.$store.state.user.userInfo.studentId){
        this.$router.push({
                name:'shopCar'
            })
   
    }else{
        this.goReg()
        }
    },
    goReg(){
      this.$router.push({
            name:'userRegister'
         })
          // this.$dialog.confirm({
          //       title: '未登录',
          //       message: '现在去登录？',
          //   }).then(() => {
          
          //   })
    },
  }
};
</script>
<style scoped lang="less">
/* pages/courseDetail/beforeBuy/beforeBuy.wxss */
.beforeBuyBox {
  padding-bottom:70px ;
 }
.beforeBuyBox .courseimg /deep/.van-image{
  width: 100%;
  height: 150px;
  overflow: hidden;
}
.beforeBuyBox .top{
  background-color: #fff;
  min-height: 80px;
  padding: 20px 16px 16px;
}
.beforeBuyBox .top .title{
 font-size: 18px;
  color: #20242A;
  font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
  word-break: break-all;
}
.beforeBuyBox .com{
  background-color:#fff;
  padding: 10px 0;
  margin-top: 10px;
}
.beforeBuyBox .top .title .gradeName{
 background-color: #00C0F9;
  font-size: 12px;
  padding: 4px 8px;
  color: #fff;
  border-radius: 3px;
  margin-right: 12px;
}
.beforeBuyBox .top .other{
  display: flex;
  margin-top: 16px;
}
.beforeBuyBox .top .other .otherText{
  font-size: 12px;
  color: #5B6066;
  font-family:PingFangSC-Regular,PingFang SC;
  line-height: 12px;
}
.beforeBuyBox .top .other .price{
  font-size: 18px;
  color: #FE3E23;
  flex: 1;
  font-family:PingFangSC-Medium,PingFang SC;
}
.beforeBuyBox .com .detail{
  font-size: 14px;
  color: #5B6066;
  background-color: #fff;
  padding: 14px 23px 6px 17px;
  line-height: 22px;
  word-break: break-all;
}
.valueClass{
  color: #20242A ;
  font-size:14px;
font-family:PingFangSC-Regular,PingFang SC;
}
.van-cell__value {
      min-width: 70%;
      span {
        display: inline-block;
        text-align: left;
        word-break: break-all;
      }
    }
</style>