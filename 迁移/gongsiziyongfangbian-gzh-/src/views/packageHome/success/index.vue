<template>
  <div class="success-wrap">
    <!--pages/success/success.wxml-->
    <div class="success-container">
      <van-icon name="passed" size="50px" color="#3AD179" />
      <div class="text">{{message}}</div>
      <div class="text" style="color:#888888;">{{otherText}}</div>
    </div>
    <div class="wrap btn-wrap">
      <van-button block round type="primary" @click="successTo">{{backWord}}</van-button>
    </div>
  </div>
</template>

<script>
export default {
    data(){
        return{
            message: '', //提示文字  操作成功
            path: null, //点击完成跳转的路由
            backWord:"",  // 确定
            otherText:''
        }
    },
    mounted(){
        var options = this.$route.query
        this.message= options.message ||'操作成功',
        this.path=options.path||'',
        this.backWord=options.backWord||'确定',
        this.otherText=options.otherText||''
    },
    methods:{
          successTo () {
            //跳转到当前页传path，点击完成会跳转到指定path，否则点击完成返回上一页
            this.path ?
            this.$router.replace({
                name:this.path
            }): this.$router.go(-1)
        }
    }
};
</script>

<style scoped>
/* pages/success/success.wxss */
.success-wrap{
  background-color: #fff;
  min-height: 100%;
}
.success-container {
  text-align: center;
  padding: 105px 0 100px 0;

}
.van-button__text{
  font-size: 18px;
}
.success-container .text {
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