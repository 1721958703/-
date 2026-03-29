
<template>
     <div :class="{'com-step-line':true, 'com-step-line--active':active}"></div>
</template>

<script>

export default {
  data(){
    return{
   
    }
  },
  props:{
    active:{
      type:Boolean,
      default:false
    }
  },
  components: {},
  computed: {
    
  },
  mounted(){
    
  },
  methods:{
   
  },
};
</script>
<style scoped lang="less">
/* component/step-line/index.wxss */
.com-step-line{
  width: 40px;
  height: 4px;
  background: #f5f5f5;
  display: inline-block;
  margin-right: 2px;
  vertical-align: top;
} 
.com-step-line--active{
  background: #FF9F00;
}
</style>