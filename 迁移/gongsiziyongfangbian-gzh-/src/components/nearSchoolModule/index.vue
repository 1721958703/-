
<template>
    <div class="wrap">
        <!--pages/found/nearSchool/nearSchool.wxml-->
<div class="box" v-for='(item ) in list' :key="item.schoolId">
  <van-image class="left-img" fit="cover" :src="item.schoolImg || defaultImg" @click="goSchoolDetail(item.schoolId,item.schoolName)">
    <template v-slot:loading>
    <van-loading type="spinner" size="20" />
  </template>
</van-image>
  <div class="right">
    <div class="right-school" @click="goSchoolDetail(item.schoolId,item.schoolName)">
      <span class="schoolName">{{item.schoolName}}</span>
      <!-- <span class="distance">距离：{{item.distance}}</span> -->
    </div>
    <div class="place" @click="goSchoolDetail(item.schoolId,item.schoolName)">
    <div class="img">
     <van-image width="14" height="14" fit="contain" :src="require('@/assets/images/dingwei.png')"/>
    </div>
    <span class="text">{{item.schoolAddress}}</span>
    </div>
    <div class="right-phone" @click="call(item.schoolPhone)">
     <div class="img">
        <van-image width="15" height="15" sfit="contain" :src="require('@/assets/images/tel.png')"/>
      </div>
      <span class="phoneNum">电话：{{item.schoolPhone}}</span>
      <!-- <van-icon name="phone-o" size="20px" color="#7A7A7A" catchtap="call"/> -->
    </div>
  </div>
</div>



    </div>
</template>

<script>

export default {
  data(){
    return{
      defaultImg:require('@/assets/images/schoolMr.png')
    }
  },
  props:{
       list:{
        type:Array,
        default:()=>{return []}
        }

  },
  components: {},
  computed: {
    
  },
  mounted(){
    
  },
  methods:{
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
    call(schoolPhone){
    if(!schoolPhone){
      this.$toast('暂无联系方式')
    }else{
 window.location.href = "tel:" + schoolPhone;
    }
   
  },
  },
};
</script>
<style scoped lang="less">
.box{
  width: 100%;
  min-height: 80px;
  display: flex;
  background-color: #fff;
  margin: 10px 0 0 0;
}
.box .left-img{
  height: 75px;
  width: 120px;
  margin: 2px 10px;
  border-radius: 3px;
}
.box .left-img /deep/.van-image__img{
  height: 75px;
  width: 120px;
  border-radius: 3px;
}
.box .right{
  flex: 1;
  min-height: 60px;
  margin:0 10px 10px 0;
  /* display: flex;
  align-items: center; //上下
  justify-content: center; //左右 */

}
.box .right .right-school{
  display: flex;
  min-height: 15px;
  line-height: 15px;
  margin: 10px 0;
}
.box .right .schoolName{
 font-size:15px;
font-family:PingFangSC-Regular,PingFang SC;
color:rgba(32,36,42,1);
line-height:15px;
   word-break: break-all;
}
.box .right .distance{
  color: #8F8F8F;
  font-size: 14px;
}
.box .right .place{
  min-height: 12px;
  line-height: 12px;
  display: flex;
   word-break: break-all;
}
.box .right .text{
   font-size: 12px;
  font-family:PingFangSC-Regular,PingFang SC;
color:rgba(91,96,102,1);
line-height:12px;
  margin-left: 8px;
  float: left;
  flex: 1;
}
.box .right .right-phone{
  min-height: 12px;
  line-height: 12px;
  margin-top: 7px;
  display: flex;
}
.box .right .right-phone .phoneNum{
   font-size:12px;
font-family:PingFangSC-Regular,PingFang SC;
color:#FF9F00;
line-height:12px;
  margin-left: 8px;
  float: left;
  flex: 1;
}
.img{
  float: left;
}
</style>