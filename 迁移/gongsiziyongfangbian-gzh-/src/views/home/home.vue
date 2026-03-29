<template>
    <div class="homeBox">
        <!-- 扫一扫、付款码、自助挂失、账户充值 -->
            <div class="head">
                <div class="headBox">
                  <div v-for="item in homeList.list" :key="item.functionCode">
                    <scan :item='item' v-if="item.functionCode=='SYS'&&item.state==0" />
                    <pay :item='item' v-if="item.functionCode=='FKM'&&item.state==0"/>
                    <lossOfSelf :item='item' v-if="item.functionCode=='ZZGS'&&item.state==0"/>
                    <recharge :item='item' v-if="item.functionCode=='ZHCZ'&&item.state==0"/>
                  </div>
                </div>
            </div>
            <homeNav v-if="homeList.list" :homeList="homeList.list"></homeNav>

        <div v-for="item in homeList.list" :key="item.homepageSetId">
        <!-- 系统通知 -->
        <homeMessage v-if="item.functionCode=='XTTZ'&&item.state==0"></homeMessage>
        <!-- 轮播 -->
        <homeSwiper v-if="item.functionCode=='XYLBT'&&item.state==0"></homeSwiper>
        </div>
        <!-- 我的班级 -->
        <div class="com" v-if='(userInfo.type=="14"||userInfo.classId)&&isShowClass'>
          <titleModule :isLink="false" name="我的班级"></titleModule>
          <homeClass :homeList="homeList.classList"></homeClass> 
      </div>
      <!-- 班级圈 -->
      <!-- <div v-for="item in homeList.list" :key="item.functionCode">
        <div class="com" v-if='userInfo.type=="14"&&item.functionCode=="BJQ"&&item.state==0'>
            <titleModule to="/circleClass" :isLink="true" name="班级圈"></titleModule>
            <div v-for='(item,index) in circleList' :key='index'>
                <circleOfClass :item='item' @getPageList="getPageList"/>
            </div>
        
      </div>
    </div> -->
    
    </div>
</template>
<script>
import {getPageList,getMenuPageSetList}  from '@/API/home'
import homeClass from './homeClass'
import homeSwiper from './homeSwiper'
import homeMessage from './homeMessage'
 import homeNav from './homeNav'
 import scan from './scan'
 import pay from './pay'
 import lossOfSelf from './lossOfSelf'
 import recharge from './recharge'
import titleModule from '@/components/titleModule'
import circleOfClass from './circleClass/circleOfClass'
export default {
    name:'home',

    data(){
        return{
            adpicList:[],
            disable:true,
            circleList:[],
            homeList:[],
            message:'',
            isShowClass:false
        }
    },
    components: {
     homeClass,
     titleModule,
     homeSwiper,
     homeMessage,
     homeNav,
     scan,
     pay,
     lossOfSelf,
     recharge,
     circleOfClass
  },
  computed: {
     userInfo(){
          return this.$store.state.user.userInfo
      },
  },
  activated(){
     this.getMenuPageSetList()
  },
  methods:{
    //获取主页配置
async getMenuPageSetList(){
   const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
        });
   const res = await getMenuPageSetList()
   toast.clear()
   if(res && res.rsCode=='AAAAAAA'){
    this.homeList= res.data
    if( this.homeList.classList.length>0){
      this.isShowClass=true
    }else{
      this.isShowClass=false
    }
    // if(this.userInfo.type=="14"||(this.userInfo.type=="15"&&this.userInfo.classId)){
    //   this.getPageList()
    // }
   }else{
     this.$toast(res.rsMsg||'请求失败');
   }
},
    //获取班级圈列表
    async getPageList(){
      var params = {
        "pageSize":3,
        "pageNum":1,
        "extId":this.userInfo.schoolId,
        "studentId":this.userInfo.studentId,
        "dataSourcesType":this.userInfo.type,
        "classId":this.userInfo.classId,
        "customerId":this.$store.state.user.userInfo.customerId
      }
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
        });
      const res = await getPageList(params)
       toast.clear()
      if(res && res.rsCode=='AAAAAAA'){
          this.circleList= res.data.list
      }else{
       this.$toast(res.rsMsg||'请求失败');
      }
    },

      goPayManage(){
          this.$router.push({
            name:"payManage",
        　　query:{
                
            }
        }) 
       
      },
  }
}
</script>
<style scoped lang="less">
.homeBox{padding-bottom: 70px;}
.head{
height:110px;
width: 100%;
background:linear-gradient(177deg,rgba(104,143,248,1) 0%,rgba(117,143,240,1) 55%,rgba(195,144,191,1) 96%,rgba(230,145,169,1) 100%);
border-radius: 0 0 20px 20px;
padding-top:14px;
}


.homeBox .headBox {
  width: 100%;
  min-height: 57px;
  display: block;
}
.homeBox .com{
  background-color: #fff;
  border-radius: 3px;
  padding:10px 0;
  margin: 16px;
}
.subBtn{
  width: 100%;
  min-height:30px;
  position: fixed;
  left: 0;
  bottom:50px;

}
.subBtn .van-field-class{
  min-height:30px!important;
  background-color: #F7F7F7!important;
  padding:7px 5px!important;
  width: 80%!important;
}
.subBtn .van-button--small{
  border-radius:3px;
}
.model{
position: fixed;
height: 100%;
width: 100%;
left: 0;
right: 0;
}
</style>