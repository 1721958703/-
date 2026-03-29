<template>
  <div class='swiper-wrap'>
    <img class='home-swiper-bg' :src="bgImg" alt="">
    <van-swipe class='r-swiper' :autoplay="4000">
      <van-swipe-item v-for="(image, index) in images" :key="index">
        <imgLoad  fit='fill' :src='image'/>
      </van-swipe-item>
    </van-swipe>
  </div>
</template>

<script>
    import imgLoad from '@/components/packageMall/img-load'
    export default {
        name: "packageMallSwiperItem",
        data(){
            return{
                bgImg:require('@/assets/packageMall/home-swiper-bg.png')
            }
        },
        props:{
            images:{
                type:Array,
                default:()=>{
                    return[]
                }
            }
        },
        components:{
            imgLoad
        },
        methods:{

        }
    }
</script>

<style scoped>
  /*swiper*/
  .swiper-wrap{
    width: 100%;
    box-sizing: border-box;
    height: 170px;
    padding: 10px 15px 0;
    position: relative;
  }
  .r-swiper {
    width: 100%;
    height: 100%;
    border-radius: 5px;
    overflow: hidden;
    box-shadow: 0px 1px 4px rgba(236, 194, 194, 0.23);
    position: relative;
    z-index: 1;
    background: #fff;
  }
  .home-swiper-bg{
    position: absolute;
    left: 0;
    top: -1px;
    width: 100%;
    height: 140px;
  }
</style>
