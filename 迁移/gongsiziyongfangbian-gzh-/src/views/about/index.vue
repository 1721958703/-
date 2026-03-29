
<template>
    <div class="ab-wrap">
      <div class="line"></div>
        <van-collapse v-model="activeName" accordion v-for="(item,index) in list" :key="index">
          <van-collapse-item :title="item.title" :name="index">{{item.value}}</van-collapse-item>
        </van-collapse>
<div class="logout">
  <van-button @click="showActions"  type="primary" round block>退出登录</van-button>
</div>
<van-action-sheet
  v-model="show"
  :actions="actions"
  cancel-text="取消"
  description="您确定退出当前登录帐号？"
  close-on-click-action
  @cancel="onCancel"
  @select="logout"
/>
    </div>
</template>

<script>
import {logout} from '@/API/login'
import {clearLoginInfo} from '@/utils/index'
export default {
  data(){
    return{
      activeName: [],
      list:[{
        title:"1.如何激活登录账号？",
        value:"用户需提前在系统中登记人员信息后，方可在移动端激活账号。激活过程中，使用的证件号码，为用户在系统登记信息时预留的证件号码，使用的消费密码默认为证件号码后6位。"
      },{
        title:"2.如何修改登录密码？",
        value:"用户可在【我的】->【个人设置】->【登录密码修改】功能中修改。"
      },{
        title:"3.如何修改消费密码？",
        value:"人员信息在系统中登记时，系统自动创建校园卡账户信息，消费密码为该账户的支付密码。在线上或线下使用校园卡账户进行支付时需要使用消费密码进行验证。用户可在【我的】->【个人设置】->【消费密码修改】功能中修改，建议激活账号首次登录系统后，修改默认的消费密码。"
      },{
        title:"4.登录密码忘记了怎么办？",
        value:"用户可以在登录页面，通过【忘记密码】功能，重新设置登录密码。"
      },{
        title:"5.如何缴费？",
        value:"用户登录系统后，可在【我的】->【缴费管理】功能中，查询到待缴费记录后，按照步骤完成费用缴纳。"
      },{
        title:"6.如何缴纳非税费用？",
        value:"用户登录系统后，可在【我的】->【非税缴费】功能中，输入缴款码，查询待缴费记录后，按照步骤完成费用缴纳。"
      }],
      show: false,
      actions: [
        { name: '确定' ,color: '#B52AF1'},
        
      ],
    }
  },
  components: {},
  computed: {
    
  },
  mounted(){
    
  },
  methods:{
    onCancel() {
      this.show=false
    },
    showActions(){
      this.show=true
    },
   logout(){
      logout({"token":this.$store.state.user.token}).then(data => {
        this.show=false
         //清除登录信息
        clearLoginInfo() 
          // localStorage.token = ''
          // localStorage.studentId = ''
          // localStorage.schoolId = ''
          // localStorage.customerNo = ''
          // var userInfo = this.$store.state.user.userInfo
          // userInfo.studentId = ''
          // userInfo.schoolId = ''
          // userInfo.customerNo = ''
          // this.$store.commit('user/updateUserInfo',userInfo)
          // this.$store.commit('user/updateToken','')

          this.$router.replace({
              name:'login'
          })
       })
  },
  },
};
</script>
<style scoped lang="less">
/* pages/about/index.wxss */
.ab-wrap{
  padding-bottom: 60px;
}
.line{
  height: 10px;
}
.logout{
  position: fixed;
  bottom: 0;
  padding: 0 15px 10px;
  width: 100%;
  box-sizing: border-box;
}
/deep/.van-button__text{
  font-size: 18px;
}
/deep/.van-action-sheet__cancel{
color: #20242A;
}
/deep/.van-action-sheet__description{
color: #20242A;
font-size: 16px;
}
</style>