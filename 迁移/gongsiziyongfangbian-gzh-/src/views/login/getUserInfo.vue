<template>
  <div></div>
</template>

<script>
export default {
    data(){
        return{

        }
    },
    computed:{

    },
    mounted(){
        this.redirectPath() //路由重定向
    },
    methods:{
    //重定向页面
    redirectPath() {
      var isUseCard =this.$store.getters['user/isUseCard']
    // 11(开卡创建的用户,无家校沟通 ),14 15(04学校老师), 12 13(12培训学生), 11  14 15 需要使用一卡通功能
      if (isUseCard) {
        this.$router.replace({
          name:'home/home',
        })
      } else {
        this.$router.replace({
          name:'found/found',
        })
      }
    },
    }
}
</script>

<style>

</style>