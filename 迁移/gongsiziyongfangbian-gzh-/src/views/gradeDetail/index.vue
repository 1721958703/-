<template>
<div class="gradeDetailBox">
<div class="topBox">

    <div class="top">
      <div class="title">
        <span class="gradeName">{{className}}</span>{{classTypeValue}}
      </div>
      <div class="other">
        <span class="otherText">有效期至：{{classExpiryTime}}</span>
        <span class="otherText">包含{{classCourseNumer}}门课</span>
      </div>
      <div class="other">
        <priceFormate class="price" :value="classCoursePrice"></priceFormate>
        <span class="peopleNum">{{peopleNum}}人正在学习</span>
      </div>
    </div>
  </div>
   <!-- 班级简介 -->
  <div class="com">
    <div style="padding:0 4px;">
      <titleModule :isLink="false" name="班级简介"></titleModule>
   </div>
  <div class="detail">{{classIntr}}</div>
  </div>
  <!-- 包含课程 -->
  <div class="com">
  <div style="padding:0 4px;">
    <titleModule :isLink="false" name="包含课程"></titleModule>
   </div> 
   <div style="background-color: #fff;padding:16px 0 0 4px;">
    <courseModuleTwo v-for="item in courseList" :key='item.courseId' :item='item'></courseModuleTwo>
    </div>
  </div>
  <!-- 推荐教师 -->
  <div class="com">
   <div style="padding:0 4px;">
    <titleModule :isLink="false" name="授课教师"></titleModule>
   </div>
   <teacherModule :teacherList="teacherList"></teacherModule>
  </div>
  <!-- 正在学习 -->
  <learnPeopleModule :userList="userList"></learnPeopleModule>
  <!-- 底部加入 -->
  <van-goods-action v-if="hasPlatform!='ios'&&$store.state.user.userInfo.type!=13&&stuAddClassJudge===0">
  <van-goods-action-icon icon="cart-o" text="购物车" :info="shopNum" @click="goCart"/>
  <van-goods-action-button text="立即加入" type="warning" @click="addCart"/>
</van-goods-action>       
</div>
</template>

<script>
import {getInfo,getClassCourseList,getClassStudentList,addStudentClass,getClassTeacherList}  from '@/API/grade'
import {getCartList}  from '@/API/courseDetail'
import titleModule from '@/components/titleModule'
import priceFormate from '@/components/price-formate'
import courseModuleTwo from '@/components/courseModuleTwo'
import teacherModule from '@/components/teacherModule'
import learnPeopleModule from '@/components/learnPeopleModule'
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
export default {
    name:'gradeDetail',

    data(){
        return{
            courseList:[],
            teacherList:[],
            userList:{},
            peopleNum:'',
            shopNum:null,
            className:'',
            classTypeValue:'',
            classExpiryTime:'',
            classCourseNumer:'',
            classCoursePrice:'',
            classIntr:'',
            classId:'',
            schoolId:'',
            stuAddClassJudge:0
        }
    },
    components: {
     titleModule,
     priceFormate,
     courseModuleTwo,
     teacherModule,
     learnPeopleModule
  },
  computed: {
      hasPlatform(){
      return this.$store.state.user.userInfo.platform
    },
  },
  mounted(){
      this.classId=this.$route.query.classId
      this.schoolId=this.$route.query.schoolId
      this.getInfo()
    this.getClassCourseList()
    this.getClassStudentList()
    this.getClassTeacherList()
    this.getCartList()
  },
  methods:{
      //获取班级基本信息
async getInfo(){
  var params = {
    "studentId":this.$store.state.user.userInfo.studentId,
    "classId":this.classId,
    "schoolId":this.schoolId,
    "customerId":this.$store.state.user.userInfo.customerId
  }
 const toast = this.$toast.loading({
    duration: 0, // 持续展示 toast
    forbidClick: true,
    message: '加载中',
    });
   const res = await getInfo(params)
   toast.clear()
   if(res && res.rsCode=='AAAAAAA'){
       this.className=res.data.className
        this.classTypeValue=res.data.classTypeValue
        this.classExpiryTime=res.data.classExpiryTime
        this.classCourseNumer=res.data.classCourseNumer
        this.classCoursePrice=res.data.classCoursePrice
        this.classIntr=res.data.classIntr,
        this.stuAddClassJudge=res.data.stuAddClassJudge
   }else{
    this.$toast(res.rsMsg||'请求失败');
   }
},
//获取班级课程信息
async getClassCourseList(){
  var params = {
    "classId":this.classId,
    "schoolId":this.schoolId,
    "customerId":this.$store.state.user.userInfo.customerId
  }
   const res = await getClassCourseList(params)
   if(res && res.rsCode=='AAAAAAA'){
      this.courseList=res.data.list
   }else{
    this.$toast(res.rsMsg||'请求失败');
   }
},
//获取班级学习人员
async getClassStudentList(){
  var params = {
    "classId":this.classId,
    "schoolId":this.schoolId,
    "customerId":this.$store.state.user.userInfo.customerId
  }
   const res = await getClassStudentList(params)
   if(res && res.rsCode=='AAAAAAA'){
      this.userList=res.data
      this.peopleNum=res.data.totalCount
   }else{
    this.$toast(res.rsMsg||'请求失败');
   }
},
//获取班级的老师
async getClassTeacherList(){
  var params = {
    "classId":this.classId,
    "schoolId":this.schoolId,
    "customerId":this.$store.state.user.userInfo.customerId
  }
  
   const res = await getClassTeacherList(params)
   if(res && res.rsCode=='AAAAAAA'){
      this.teacherList=res.data.list
   }else{
    this.$toast(res.rsMsg||'请求失败');
   }
},
//加入购物车
    async addCart(){
    if(!!this.$store.state.user.userInfo.customerId){
        var params = {
            "studentId":this.$store.state.user.userInfo.studentId,
            "classId":this.classId,
            "schoolId":this.schoolId,
            "customerId":this.$store.state.user.userInfo.customerId
        }
        const res = await addStudentClass(params)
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
        
    },
  }
}
</script>
<style scoped lang="less">
.gradeDetailBox {
 padding-bottom:70px ;
}

.gradeDetailBox .top{
  background-color: #fff;
  min-height: 80px;
  padding: 20px 16px 8px;
  
}
.gradeDetailBox .top .title{
  font-size: 18px;
  color: #20242A;
  line-height: 24px;
  margin-bottom: 12px;
  word-break: break-all;
}
.gradeDetailBox .top .title .gradeName{
  background-color: #F9C01F;
  font-size: 12px;
  padding: 4px 8px;
  color: #fff;
  border-radius: 3px;
  margin-right: 12px;
}
.gradeDetailBox .top .other{
  height: 20px;
  line-height: 20px;
  margin-bottom: 12px;
}
.gradeDetailBox .top .other .otherText{
  margin-right: 9px;
  font-size: 14px;
  color: #5B6066;
}
.gradeDetailBox .top .other .price{
  font-size: 18px;
  color: #FE3E23;
  float: left;
}
.gradeDetailBox .top .other .peopleNum{
  color: #91959A;
  font-size: 12px;
  float: right;
}
.gradeDetailBox .com{
  background-color:#fff;
  margin-top: 10px;
  padding:10px 0;
}
.gradeDetailBox .com .detail{
  font-size: 14px;
  color: #222222;
  background-color: #fff;
  padding: 10px 16px 10px;
  word-break: break-all;
}
.gradeDetailBox .join{
  width: 100%;
  height: 52px;
  background-color: #fff;
  position: fixed;
  bottom: 0;
  left: 0;
}
.gradeDetailBox .join .joinBtn{
  margin:4px 16px 0 0;
  height: 43px;
  width:116px;
  background-color: #FF7226;
  color: #fff;
  border-radius:21px;
  line-height: 43px;
  text-align: center;
  font-size: 16px;
  float: right;
}
</style>