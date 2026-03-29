
<template>
   <!--pages/userActive/userActive.wxml-->
<div class="wrap">
	<div class="title">
		请填写以下信息重置密码
	</div>
	<div class="step-line-wrap">
		<step-line active />
		<step-line />
		<step-line />
	</div>

<div class="mar-bot mar-top">
  <van-field
	 style='background:#f4f5f7;border-radius:4px;'
		placeholder-style='color:#c3c3c3'
    v-model.trim='schoolName'
    center
    clearable
    maxlength='64'
    placeholder="请输入学校名称"
    :border="false"
  >
    <van-image
	    slot='left-icon'
	    class='left-icon'
			width='15'
		  height='15'
			fit="contain"
			:src="require('@/assets/images/school.png')"
		/>
  </van-field>
</div>

<div class="mar-bot">
  <van-field
	  style='background:#f4f5f7;border-radius:4px;'
		placeholder-style='color:#c3c3c3'
    v-model.trim='name'
    center
    clearable
	  maxlength='64'
    placeholder="请输入持卡人姓名"
    :border="false"
  >
    <van-image
	    slot='left-icon'
	    class='left-icon'
			width='15'
		  height='15'
			fit="contain"
			:src="require('@/assets/images/name.png')"
		/>
  </van-field>
</div>

<div class="mar-bot">
  <van-field
	  style='background:#f4f5f7;border-radius:4px;'
		placeholder-style='color:#c3c3c3'
    v-model.trim='idCard'
    center
    clearable
    maxlength='18'
    placeholder="请输入证件号码"
    :border="false"
  >
    <van-image
	    slot='left-icon'
	    class='left-icon'
			width='15'
		  height='15'
			fit="contain"
			:src="require('@/assets/images/card.png')"
		/>
  </van-field>
</div>

<div class="mar-bot">
  <van-field
	  style='background:#f4f5f7;border-radius:4px;'
		placeholder-style='color:#c3c3c3'
    v-model.trim='buyPassword'
    center
    clearable
    maxlength='6'
		type='password'
    placeholder="请输入消费密码"
    :border="false"
  >
	 <van-image
	    slot='left-icon'
	    class='left-icon'
			width='15'
		  height='15'
			fit="contain"
			:src="require('@/assets/images/pwd.png')"
		/>
  </van-field>
</div>



<div class="btn">
	<van-button type='primary' block round @click="toSetTelphone">下一步</van-button>
	<tip-to-login />
</div>
</div>


</template>

<script>
import {Base64} from '@/utils/encode/base64'
import {checkConsumePwd} from '@/API/login'

import stepLine from "@/components/step-line";
import tipToLogin from "@/components/tip-to-login/index";
 import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'

export default {
  data(){
    return{
    none: false,

        schoolName: '',
        name: '', //持卡人姓名
        idCard: '',
        buyPassword: '',
        allowInit:'0', //
    }
  },
  components: {
      "step-line": stepLine,
    "tip-to-login": tipToLogin
  },
  computed: {
    
  },
  mounted(){
    
  },
  methods:{
   toSetTelphone: function () {
    var schoolName = this.schoolName
    var name = this.name
    var idCard = this.idCard
    var buyPassword = this.buyPassword
    if (!schoolName || !name || !idCard || !buyPassword) {
       this.$toast('请填写完整信息');
      return
    }
    // 正则表达式：
    var idcardReg = /^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$|^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}([0-9]|X)$/;
    if (!idcardReg.test(idCard)) {
      //  this.$toast('请输入正确身份证号');
      // return
    }
    var params ={
      certNo:idCard,
      accName:name,
      consumePwd:Base64.encode(buyPassword),
      orgName:schoolName,
      allowInit:this.allowInit
    }
    const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
        });
              var rand = getUUID()
      var newParams = getEncryptData(params,rand)
    checkConsumePwd(newParams).then(data=>{
        toast.clear();
      if(data&&data.rsCode=='AAAAAAA'){
        var activeInfo = this.$store.state.user.activeInfo
        activeInfo.schoolName = schoolName
        activeInfo.name = name
        activeInfo.idCard = idCard
        activeInfo.buyPassword = buyPassword
        activeInfo.customerId = data.data.customerId
        activeInfo.orgId = data.data.orgId
         activeInfo.phone = data.data.telephone||''
        this.$store.commit('user/updateActiveInfo',activeInfo)
        this.$router.replace({
            name:'forgetPasswd/forgetPwdPhone'
        })
      }else{
        this.$toast(data.rsMsg||'请求失败');
      }
    })
   
  },
  },
};
</script>
<style scoped lang="less">
.wrap{
  padding:  0 16px;
  padding-top: 1px;
  box-sizing: border-box;
  min-height: 100%;
  background: #fff;
}

.title{
  color: #20242A;
  margin-top: 35px;
  font-size: 21px;
  font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
}
.step-line-wrap{
  height: 5px;
  margin:15px 0 ;
}
.left-icon{
  width:15px;
  height: 15px;
  margin-right: 30px;
}
.van-button__text{
  font-size: 18px;
}
.mar-bot{
  margin-bottom: 20px;
}
.mar-top{
  margin-top: 50px;
}
.btn{
  margin-top: 86px;
}

.text-wrap{
  text-align: center;
  font-size: 14px;
  margin-top: 12px;
  color: #939393;
}
.fonts-wrap{
  font-size: 12px;
  padding-left: 18px;
}
</style>