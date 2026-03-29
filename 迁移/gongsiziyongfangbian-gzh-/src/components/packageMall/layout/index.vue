<template>
    <div class='layout '>
      <div class='title' ref='titleNode'>
        <slot name='navbar'>
          <!--<van-nav-bar
            :title="title"
            :left-text="leftText"
            left-arrow
            @click-left="onClickLeft"
            @click-right="onClickRight"
          >
            <van-icon class='fonts-size' slot='right' name="wap-home-o" />
          </van-nav-bar>-->
        </slot>
      </div>
      <div class='main' >
        <slot></slot>
      </div>
      <div class='tabbar'>
        <slot name='tabbar'></slot>
      </div>
    </div>
</template>

<script>
    // import {redirectUrl} from '@/utils'
    export default {
        name: "index",
        data(){
            return{
                titleNode:''
            }
        },
        props:{
            // title:'',
            // leftText:'',
            //返回 重定向
            // urlName:'',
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
        mounted(){
            this.titleNode = this.$refs.titleNode
        },
        activated(){
            this.emitTitleOffset()
        },
        methods:{
            sss(){
                this.$toast('ss')
            },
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
            },
            emitTitleOffset(){
                this.$nextTick(()=>{
                    var offsetHeiBot = this.titleNode.getBoundingClientRect().bottom
                    this.$emit('offsetHeiBot',offsetHeiBot)
                })
            },
            onClickRight(){
                var obj = {
                    name: 'home',
                    type: 0
                }
                // redirectUrl(this, obj)
            }
        }
    }
</script>

<style  scoped lang='less' >
  .layout{
    width: 100%;
    display: flex;
    height: 100%;
    flex-direction: column;
    /*background: #eaeaea;*/
    .title{
      width: 100%;
    }
    .main{
      flex: 1;
      overflow: hidden;
      overflow-y: auto;
      display: flex;
      -webkit-overflow-scrolling: touch;
    }
    .tabbar{
      position: relative;
    }
    .fonts-size{
      font-size: 20px;
    }
  }

</style>
