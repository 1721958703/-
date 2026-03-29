
<template>
    <div class="nicknameReviseBox">
        <van-field label="昵称" v-model="nickName" placeholder="请输入用户名" maxlength="50" clearable :error='!nicknameIsPass' @input="onNickNameChange" />
        <div class="text">设置后，其他人将看得到你的昵称</div>
        <div class="wrap btn-wrap">
            <van-button  block round type="primary" @click="changeNickName">保存</van-button>
        </div>
    </div>
  
</template>

<script>
import {
  modifyNickName
} from '@/API/mySetting'

import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
export default {
  data() {
    return {
      nickName: "",
    hasClickBtn:false
    };
  },
  components: {
   
  },
  computed: {
      nicknameIsPass(data){
      if(this.hasClickBtn){
        return this.nickName!=''
      }
      return true
    }
  },
  mounted() {
      this.nickName=this.$store.state.user.userInfo.nickName
  },
  methods: {
    onNickNameChange: function (value) {
      this.nickName= value
     
    },
    changeNickName:function(e){
      this.hasClickBtn=true
      if(this.nickName.trim()==''){
        this.nickName=''
      }
      if(this.nickName.trim()){
        this.nicknameSubmit()
      }
    },
     async nicknameSubmit(){
      var params = {
          "mobile":this.$store.state.user.userInfo.telphone,
          "nickName":this.nickName,
          "orgId":this.$store.state.user.userInfo.schoolId,
          "customerId":this.$store.state.user.userInfo.customerId
        }
        this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
     const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
        });
       const res = await modifyNickName(newParams)
           toast.clear();
       if(res && res.rsCode=='AAAAAAA'){
           let { userInfo } =this.$store.state.user;
        userInfo.nickName = this.nickName;
        this.$emit('user/userInfo',userInfo)
        this.$router.replace({
            name:'success',
            query:{
                message: '昵称修改成功',
                backWord:'返回'
            }
        })
          
       }else{
         this.$toast(res.rsMsg||'请求失败');
       }
    }
  }
};
</script>
<style scoped lang="less">
.nicknameReviseBox{
    padding-top: 10px;
}
.nicknameReviseBox .wrap{
  padding: 0 16px;
}
.nicknameReviseBox .btn-wrap{
  margin-top: 360px;
}
.nicknameReviseBox .text{
  margin: 10px 15px;
  line-height: 20px;
  font-size:12px;
font-family:PingFangSC-Regular,PingFang SC;
  color:#91959A;
}
/deep/.van-cell__title{
color:#20242A;
font-size:16px;
font-family:PingFangSC-Regular,PingFang SC;
}
/deep/.van-field__control{
font-size: 15px;
}
.van-button__text{
  font-size: 18px;
}
</style>