<template>
  <van-image class='img-url--reset'
             :fit='fit'
             :lazy-load='lazyLoad'
             :src='src'>
    <template v-slot:loading>
      <van-loading type="spinner" size="20"/>
    </template>
  </van-image>
</template>

<script>
    export default {
        name: "index",
        props:{
            src:{
                type:String,
                default:''
            },
            fit:{
                type:String,
                default:'cover'
            },
            lazyLoad:{
                type:Boolean,
                default:true
            }
        },
        computed:{
            imgUrl(){
                return  this.src
            }
        },
    }
</script>

<style scoped>
  .img-url--reset{
    width: 100%;
    height: 100%;
  }
</style>
