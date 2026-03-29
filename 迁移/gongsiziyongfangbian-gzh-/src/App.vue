<template>
  <div id="app">
    <keep-alive :include="keepAliveName">
      <router-view/>
    </keep-alive>
  </div>
</template>

<script>
import {sendMsgDateHand} from '@/utils/index'
// import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'

export default {
   provide(){
        return{
           
        }
    },
  data(){
    return{
      keepAliveName:['layout','transferList','packageMallHome','packageMallOrderfill'],
    }
  },
  mounted(){
    // var data=''
    //  var val = getSimpDecryptData(data)
    //  console.log(val)
    this.appSource()
    
    //用户进入后  发送一次 记录用户信息的请求
    setTimeout(()=>{
      // sendMsgDateHand()
    },1000*3)
  },
  methods:{
   
    appSource() {
        const u = navigator.userAgent;
        const isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/);
        var userInfo = this.$store.state.user.userInfo
        
        if (isiOS) {
         userInfo.platform = 'ios'
           this.$store.commit('user/updateUserInfo',userInfo)
        } else {
          userInfo.platform = 'andriod'
            this.$store.commit('user/updateUserInfo',userInfo)
        }
      }

  },
}
</script>
<style lang="less">
html , body {
   height: 100%;
   background: #f4f5f7;
}

 #app{
   height: 100%;
   box-sizing: border-box;
   max-width: 750px;
   margin: 0 auto;
 }
 
#app .van-button--primary{
  box-shadow:  0 1px 4px #B52AF1;
//  background-color: #B52AF1;
//  border-color: #B52AF1;
}
/* 紫色 文字主题颜色 */
.text-primary{
  color:#B52AF1;
}
/* 黄色主题颜色 */
.text-info{
  color:#FF9F00;
}

</style>
