
<template>
         <div class="cover">
	<van-tabbar border placeholder @change="change" v-model='active' active-color="#B52AF1" inactive-color="#888888">
     <van-tabbar-item name="home/home" v-if='$store.state.user.userInfo.type=="11"||$store.state.user.userInfo.type=="14"||$store.state.user.userInfo.type=="15"'>
    <span style="font-size:10px;">主页</span>
    <template #icon="props">
      <img :src="props.active ? require('@/assets/images/homeActive.png') : require('@/assets/images/homeNoActive.png')"  style="width: 21px; height: 22px;"/>
    </template>
  </van-tabbar-item>
   <van-tabbar-item name="found/found" v-else>
    <span style="font-size:10px;">发现</span>
    <template #icon="props">
      <img :src="props.active ? require('@/assets/images/foundActive.png') : require('@/assets/images/foundNoActive.png')"  style="width: 21px; height: 22px;"/>
    </template>
  </van-tabbar-item>
   <van-tabbar-item name="me/me">
    <span style="font-size:10px;">我的</span>
    <template #icon="props">
      <img :src="props.active ? require('@/assets/images/myActive.png') : require('@/assets/images/myNoActive.png')"  style="width: 21px; height: 22px;"/>
    </template>
  </van-tabbar-item>
	</van-tabbar>
</div>
</template>

<script>

export default {
  data(){
    return{
      active: '',
    }
  },
  components: {},
  computed: {
    
  },
  watch:{
    '$route':{
      handler(val){
         this.$nextTick(()=>{
          this.active = val.name
         })
      },
      immediate:true
    },
  },
  mounted(){
    
  },
  methods:{
      change(val){
           this.$router.replace({
               name:val
           })
      },
  },
};
</script>
<style scoped lang="less">

</style>