<template>
  <div class="home">
    <titleBar></titleBar>
    <span>欢迎<b> {{name}} </b>使用DIY系统管理</span> 
  </div>
</template>

<script>
export default {
  data() {
    return {
      name:""
    }
  },
  created(){
    this.name=sessionStorage.getItem("userInfo")?JSON.parse(sessionStorage.getItem("userInfo")).userName:""
  }
};
</script>

<style lang="scss" scoped>
.home{
  width: 100%;
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
  span{
    font-size: 50px;
    cursor:pointer;
    background-image:-webkit-linear-gradient(bottom,red,#ff5f60,#f0c41b); 
    -webkit-background-clip:text; 
    -webkit-text-fill-color:transparent; 
  }
}
</style>