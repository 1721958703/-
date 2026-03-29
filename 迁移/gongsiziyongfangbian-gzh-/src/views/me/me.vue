
<template>
  <div class="wrap">
    <div class="head-wrap">
      <div class="head">
        <van-image width="100%" height="100%" fit="cover" round :src="headerImg|| defaultImg">
          <template v-slot:loading>
            <van-loading type="spinner" size="20" />
          </template>
        </van-image>
      </div>
      <div class="btn-r">
        <van-button
          style="box-shadow:none;"
          size="small"
          round
          type="primary"
          @click="goMysetting"
          v-if="hasLogin"
        >
          <div class="btn-font">个人设置</div>
        </van-button>
        <van-button
         style="box-shadow:none;"
          size="small"
          round
          type="primary"
          @click="goLogin"
          v-else
        >
          <div class="btn-font">未登录</div>
        </van-button>
      </div>
    </div>

    <div class="name-wrap" v-if="hasLogin">
      <van-cell :label="`电话：${telephone}`" :border="false">
        <div class="name" slot="title">{{nickName}}</div>
      </van-cell>
    </div>
    <div class="gride-wrap">
      <van-grid clickable :border="false" center column-num="3" :gutter="14">
        <van-grid-item
          use-slot
          v-for="item  in newArr"
          :class='["item" , `item${item.index}`]'
          @click="goUrl(item)"
          :key="item.url"
        >
          <div class="tip-wrap">
            <van-image width="32" height="32" fit="contain" :src="item.icon" />
            <div class="gride-tip">{{item.text}}</div>
          </div>
        </van-grid-item>
      </van-grid>
    </div>
  </div>

</template>

<script>
import { queryAcctByCustNo} from '@/API/mySetting'
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
export default {
  name:'me',
  data() {
    return {
      defaultImg:require('@/assets/images/head.png'),
       itemArr: [
      { icon: require('@/assets/images/order.png'),text: '我的订单',url: 'myOrder',index:0,type:'12'},
      // { icon:require('@/assets/images/sys.png') ,text: '系统通知',url: 'notification',index:1},
      { icon: require('@/assets/images/myCard.png'),text: '我的卡包',url: 'packageHome/myCard',index:3},
      { icon:require('@/assets/images/fee.png')  ,text: '缴费管理',url: 'feesManager/feeList',index:4},
      { icon:require('@/assets/images/no-fee.png') ,text: '非税缴费',url: 'feesManager/nonFees/msgCheck',index:5},
       { icon: require('@/assets/images/myLearn.png'),text: '我的学习',url: 'myLearn',index:6,type:'12'},
      { icon: require('@/assets/images/myteach.png'),text: '我的教学',url: 'myTeach',index:7,type:'13'},
      { icon:require('@/assets/images/family.png') ,text: '家庭账户',url: 'familyAccount',index:5,type:['11','14','15']},
      { icon:require('@/assets/images/about.png') ,text: '关于',url: 'about',index:2},

    ],
    newArr:[],
    headerImg:'',
    nickName:'',
    telephone:'',
    };
  },
  components: {},
  computed: {
    hasLogin(){
      return this.$store.state.user.userInfo.customerId
    }
  },
  activated() {
    this.showItem()
    this.queryAcctByCustNo()
  },
  methods: {
  showItem(){
    var type = this.$store.state.user.userInfo.type //用户身份类型  //培训机构老师13，学校老师15
    var arr = []
    arr = this.itemArr.filter(item=>{
         return !item.type || item.type.indexOf(type) > -1
    })
     this.newArr=arr
  },
async queryAcctByCustNo(){
    let { userInfo } =this.$store.state.user;
    if(!userInfo.customerId){
      this.headerImg = ''
      return
    }
      var params = {
        customerCode :userInfo.customerNo,
         customerId :userInfo.customerId,
        orgId :userInfo.schoolId
      }
      this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)

       const res = await queryAcctByCustNo(newParams)
       if(res && res.rsCode=='AAAAAAA'){
         var resData = getSimpDecryptData(res.data)
        this.headerImg=resData.appPhotoPath
        this.nickName=resData.nickName
        this.telephone=resData.telephone

         userInfo.telphone=resData.telephone
         userInfo.nickName = resData.nickName;
        this.$store.commit('user/updateUserInfo',userInfo)
       
       }else{
         this.$toast(res.rsMsg||'请求失败');
       }
    
    },  
  goMysetting(){
    this.$router.push({
     name:'mySetting'
   })
     
  },
  goLogin(){
     this.$router.push({
            name:'userRegister'
     })
    //   this.$dialog.confirm({
    //     title: '未登录',
    //     message: '现在去登录？',
    //   }).then(() => {
    //       this.$router.push({
    //         name:'userRegister'
    //       })
    // })
   
  },
  goUrl(item){
    let { userInfo } = this.$store.state.user;
    if(!!userInfo.customerId){
      this.$router.push({
        name: item.url
      })
    }else{
      this.goLogin()
    }
    
  },
  }
};
</script>
<style scoped lang="less">
/* pages/me/me.wxss */
.wrap{
  // padding: 0 20px;
  padding-top: 1px;
  box-sizing: border-box;
  background: #fff;
  min-height: 100%;
}
.head-wrap{
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  box-sizing: border-box;
  padding: 0 20px;
}
.head{
  width: 65px;
  height: 65px;
  border-radius: 50%;
  box-sizing: border-box;
  border:solid 2px #f3e7f8;
}
.btn-r{
  text-align: right;
  padding-top: 5px;
}
.btn-font{
  padding: 0 5px;
}
.name-wrap{
  padding-left: 15px;
  box-sizing: border-box;
}
.name-wrap .van-cell__label{
  color: #888888;
  font-size:14px;
}
.name{
  font-size:18px;
font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
color:#222222;
}
.gride-wrap{
  padding: 0 7px;
  margin-top: 30px;
}
.tip-wrap{
  text-align: center;
  padding: 7px 0;
}
.gride-tip{
   font-size:15px;
font-family:PingFangSC-Regular,PingFang SC;
color: #222222;
  margin-top: 6px;
}
.gride-wrap .item{
  border-radius: 3px;
  height: 105px;
}
.gride-wrap .item0 /deep/ .van-grid-item__content{
  background-color: #FDF5F2;
}
.gride-wrap .item1 /deep/ .van-grid-item__content{
  background-color: #F5F2FF;
}
.gride-wrap .item2 /deep/ .van-grid-item__content{
  background-color: #F2FDFE;
}
.gride-wrap .item3 /deep/ .van-grid-item__content{
  background-color: #F2FFFC;
}

.gride-wrap .item4 /deep/ .van-grid-item__content{
  background-color: #FDFAF1;
}

.gride-wrap .item5 /deep/ .van-grid-item__content{
  background-color: rgba(255,199,170,0.2);
}
.gride-wrap .item6 /deep/ .van-grid-item__content{
  background-color: #F0F9F8;
}
.gride-wrap .item7 /deep/ .van-grid-item__content{
  background-color: #F2F6FF;
}
.me-header{
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 180px;
  background: #B22430;
  color: #fff;
  font-size: 12px;
}
.me-header view{
  margin: 5px;
}
.me-header image{
  width: 45px;
  height: 45px;
  border-radius: 50%;
}
.me-cell-group{
  margin-top: 20px;
  
}
// .item /deep/ .van-grid-item__content{
//   background-color: transparent;
// }
</style>