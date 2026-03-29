<template>
    <div class='r-navbar-wrap'>
      <van-nav-bar
        :title="title"
        :left-text="leftText"
        left-arrow
        fixed
        @click-left="onClickLeft"
      />
    </div>
</template>

<script>
    export default {
        name: "index",
        data(){
            return{

            }
        },
        props:{
            title:'',
            leftText:'',
            //返回 重定向
            urlName:'',
            //返回 参数
            urlParam:{
                type:Object,
                default: ()=>{
                    return {}
                }
            },
            replace:{
                type:Boolean,
                default:false
            },

        },
        methods:{
            onClickLeft(){
                if(this.urlName){
                    var route = {
                        name:this.urlName,
                        replace:this.replace
                    }
                    if(JSON.parse(this.urlParam)!='{}'){
                        route['params']=this.urlParam
                    }
                    this.$router.push(route)
                }else{
                    this.$router.go(-1)
                }
            }
        }
    }
</script>

<style scoped>
.r-navbar-wrap{
  height: 46px;
}
</style>
