<template>
    <div>
    </div>
</template>

<script>
    // import {redirectUrl} from '@/utils'
    export default {
        name: "index",
        beforeRouteEnter(to,from,next){
            next(vm=>{
               vm.init(to,from)
            })
        },
        methods:{
          init(to,from){
              var query = this.$route.query || {}
              var name = query['_name']
              delete query['_name']
              if(!from.name ){
                  this.$router.push({
                      name,
                      query
                  })
              }else{
                  var obj={
                      name:'home',
                      type :0
                  }
                //   redirectUrl(this,obj)
              }
          }
        }
    }
</script>

<style scoped>

</style>
