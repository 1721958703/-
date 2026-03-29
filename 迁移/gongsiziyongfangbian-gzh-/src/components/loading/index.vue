
<template>
    <div class="wrap">
        <div  class="loading-wrap">
       <van-loading  size="22px" v-if='loading' type="spinner" >
          {{loadingText}}<!-- 加载中... -->
        </van-loading>
        <div v-if='!loading && !error && finished'>
          {{finishedText}}<!-- 无更多数据 -->
        </div>
        <div v-if='!loading && error' @click="errorClick">
          {{errorText}}<!-- 加载失败，点击重新加载 -->
        </div>
  </div> 
    </div>
</template>

<script>

export default {
  data(){
    return{
   
    }
  },
  props:{
      loading:{
      type:Boolean,
      default:false,
    },
    finished: {
      type: Boolean,
      default: false,
    },
    error: {
      type: Boolean,
      default: false,
    },
    loadingText:{
      type:String,
      default:'加载中...'
    },
    finishedText:{
      type:String,
      default:'无更多数据'
    },
    errorText:{
      type:String,
      default:'加载失败，点击重新加载'
    }
  },
  components: {},
  computed: {
    
  },
  mounted(){
    
  },
  methods:{
    errorClick(){
      this.$emit('errorReload')
    }
  },
};
</script>
<style scoped lang="less">
/* components/loading/index.wxss */
.loading-wrap{
  width: 100%;
  box-sizing: border-box;
  text-align: center;
  padding: 15px;
  color: #969799;
  font-size: 12px;
}

</style>