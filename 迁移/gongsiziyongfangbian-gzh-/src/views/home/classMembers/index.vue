<template>
<div class="box">
    <div  style=' position: sticky; top:0;z-index:9999;'>
          <van-search
          v-model="value"
          input-align="center"
          shape="round"
          background="#fff"
          show-action
          maxlength="30"
          placeholder="输入关键字搜索"
         @search="getSearch"
        >
        <template #action>
          <div v-if="value!=''" @click="getSearch" style="color:#8F8F8F;">搜索</div>
        </template>
        </van-search>
      </div>
  
  <div v-if="teaList&&teaList.length!=0">
      <div class="title">教师（{{teaList.length}}人）</div>
      <div class="peopleBox" v-for="item in teaList" :key="item.id">
         
        <van-image fit="cover" width="44" height="44" class="left-img" :src="item.appPhotoPath|| defaultImg">
          <template v-slot:loading>
            <van-loading type="spinner" size="20" />
          </template>
        </van-image>
        <div class="detail">
         <div class="name">{{item.memberName}}</div>
         <div class="tel">{{item.telephone}}</div>
        </div>
        <div class="biaoqian">
          <span class="text" v-if="item.positionName">{{item.positionName}}</span>
          
         
        </div>
      </div>
  </div>
<!-- 学生列表 -->
 
  <div v-if="stuList&&stuList.length!=0" >
    <div class="title">学生（{{stuList.length}}人）</div>
     
      <div class="peopleBox" v-for="item in stuList" :key="item.id">
        <van-image fit="cover" width="44" height="44" class="left-img" :src="item.appPhotoPath|| defaultImg">
          <template v-slot:loading>
            <van-loading type="spinner" size="20" />
          </template>
        </van-image>
        <div class="detail">
         <div class="name">{{item.memberName}}</div>
         <div class="tel">{{item.telephone}}</div>
        </div>
       <div class="biaoqian">
          <span class="text studentColor" v-if="item.positionName">{{item.positionName}}</span> 
        </div>
      </div>
  </div>
<!-- 暂无数据 -->
  <div v-if="stuList&&stuList.length==0&&teaList&&teaList.length==0" style="color:#5B6066;text-align:center;margin-top:100px;">暂无数据</div>
</div>
</template>
<script>
import {
  getListByParam
} from '@/API/home'
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
export default {

    data(){
        return{
            defaultImg:require('@/assets/images/head.png'),
            teaList: null,
            stuList:null,
            value:''
        }
    },
    components: {
     
  },
  computed: {},
  mounted(){
      this.getListByParam()
  },
  methods:{
      // 搜索按钮
  getSearch(){
    this.teaList= []
    this.stuList=[]
    this.getListByParam()
    },
    //班级成员
  getListByParam(){
    var params = {
      studentId:this.$store.state.user.userInfo.studentId,
      classId:this.$store.state.user.userInfo.classId,
      extId:this.$store.state.user.userInfo.schoolId,
      memberName:this.value,
      dataSourcesType:this.$store.state.user.userInfo.type,
      customerId:this.$store.state.user.userInfo.customerId
    }
    this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
    const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
    getListByParam(newParams).then(res=>{
     toast.clear()
     if(res && res.rsCode=='AAAAAAA'){
       this.teaList=res.data.teaList;
        this.stuList=res.data.stuList
     }else{
      this.$toast(res.rsMsg||'请求失败');
     }
    })
  },
  }
}
</script>
<style scoped lang="less">
.peopleBox{
  height: 44px;
  padding:8px 16px;
  background-color: #fff;
  display: flex;
}
.peopleBox .left-img{
border-radius: 50%;
}
.peopleBox .detail{
flex: 1;
}
.peopleBox .detail .name{
  font-size:15px;
  color:#20242A;
  margin:0 18px;
  line-height: 20px;
}
.peopleBox .detail .tel{
  color:#91959A;
  font-size:12px;
  line-height: 20px;
  margin:0 18px;
}
.peopleBox .biaoqian{
  font-size:10px;
  color: #fff;
 height: 44px;
}
.peopleBox .biaoqian .text{
  display: inline-block;
  padding:0 5px;
  height: 20px;
  line-height: 20px;
  background-color: #FE3E23;
  margin: 15px 6px;
  border-radius:3px;
}
.peopleBox .biaoqian .teacherColor{
  background-color: #B52AF1;
}
.peopleBox .biaoqian .studentColor{
  background-color:#5FF1AE;
}
.box .van-index-anchor{
  font-size:14px;
  color:rgba(91,96,102,1);
}
.box .title{
  font-size:14px;height:30px;line-height:30px;color:#5B6066;padding: 0 22px;
}
</style>