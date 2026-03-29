<template>
  <span
    :class='data>=0? "type-sale" : "type-get"'
  >{{preTitle}} {{data>=0 ?'-' : '+' }}{{formateVal}}元
  </span>
</template>

<script>
    export default {
        name: "index",
        props:{
            data:0,
            preTitle:'',
        },
        computed:{
            formateVal(){
                var price = parseFloat(this.data) || 0
                var newPrivce = Math.abs(price) || 0
                var formateVal = (newPrivce / 100).toFixed(2)
                return formateVal
            }
        },
    }
</script>

<style scoped>
  .type-sale{
    color: #ff4520;
  }
  .type-get{
    color: #22bd47;
  }
</style>
