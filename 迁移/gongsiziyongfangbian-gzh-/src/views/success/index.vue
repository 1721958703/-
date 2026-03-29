
<template>
  <!--pages/userActive/setPassword/setPassword.wxml-->
  <div class="wrapBox">
    <div class="success-container">
	<van-icon name="passed" size="50px" color="#3AD179" />
	<div>{{message}}</div>
  <div style="color:#888888;">{{otherText}}</div>
</div>
<div class="wrap btn-wrap">
	<van-button  block round type="primary" @click="successTo">{{backWord}}</van-button>
</div>
  </div>
</template>

<script>

export default {
  data() {
    return {
      message: '操作成功', //提示文字
    path: null, //点击完成跳转的路由
    backWord:"返回",
    otherText:''
    };
  },
//    props:{
//       item:{
//       type:Object,
//        default:()=>{return {}}
//     }
       
//   },
  components: {
   
  },
  computed: {},
  mounted() {
this.message=this.$route.query.message||'成功'
this.otherText=this.$route.query.otherText
this.backWord=this.$route.query.backWord||'返回首页'
this.path=this.$route.query.path
  },
  methods: {
    
    successTo: function () {
    //跳转到当前页传path，点击完成会跳转到指定path，否则点击完成返回上一页
        if(this.path){
            this.$router.replace({
                name:this.path
            })
        }else{
            this.$router.go(-1)
        }
    }
  }
};
</script>
<style scoped lang="less">
/* pages/success/success.wxss */
.wrapBox{
  background-color: #fff;
  height: 100%;
}
.success-container {
  text-align: center;
  padding: 105px 0 100px 0;

}
.van-button__text{
  font-size: 18px;
}
.success-container div {
 font-size:18px;
font-family:PingFangSC-Regular,PingFang SC;
  color: #3AD179;
  margin-top: 10px;
}
.wrap{
  padding: 0 15px;
}
.btn-wrap{
  margin-top: 100px;
}
</style>