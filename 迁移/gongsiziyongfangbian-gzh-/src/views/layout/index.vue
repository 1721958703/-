
<template>
    <div class="route-wrap">
        <keep-alive :include="keepAliveName">
           <router-view/>
        </keep-alive>
        <tabBar   />  
    </div>
</template>

<script>
import tabBar from '@/components/tab-bar'
export default {
  name:'layout',
  data(){
    return{
      keepAliveName:['me','found','home']
    }
  },
  components: {tabBar},
  computed: {
    
  },
  mounted(){
    
  },
  methods:{
   
  },
};
</script>
<style scoped lang="less">
.route-wrap{
  height: 100%;
  box-sizing: border-box;
  padding-bottom: 50px;
}
</style>