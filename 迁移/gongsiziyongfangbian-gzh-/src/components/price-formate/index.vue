
<template>
    <span class="wrap">
      <template v-if='!hidePre'>￥</template>{{val}}
    </span>
</template>

<script>

export default {
  data(){
    return{

    }
  },
  props:{
    value:{
      default:0,
    },
    visible:{
        type:Boolean,
      default: true,
    },
    hidePre:{
      type:Boolean,
      default: false,
    }
  },
  components: {},
  computed: {
    val(){
     var val = parseFloat(this.value) || 0
      var newVal = parseFloat(val/100)
      var forMateVal = newVal.toFixed(2)
      if (this.visible=='hide') {
        forMateVal = ''
        for (var i in newVal+'') {
          forMateVal += '*'
        }
      }
      return  forMateVal
    },
  },
  mounted(){
    
  },
  methods:{

  },
};
</script>
<style scoped lang="less">

</style>