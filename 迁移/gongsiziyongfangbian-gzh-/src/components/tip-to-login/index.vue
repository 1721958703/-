
<template>
      	<div class="text-wrap">已有账号，<span @click="goLogin"  class="text-info">立即登录</span></div>
</template>

<script>

export default {
  data(){
    return{
   
    }
  },
  components: {},
  computed: {
    
  },
  mounted(){
    
  },
  methods:{
   goLogin(){
      this.$router.push({
          name:'login'
      })
    }
  },
};
</script>
<style scoped lang="less">

</style>