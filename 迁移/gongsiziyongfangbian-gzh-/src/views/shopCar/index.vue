
<template>
  <div class="wrap">
    <div v-if="updating || goodsList.length>0">
      <div class="line">共{{goodsList.length}}件商品</div>

      <carItem
        :data="item"
        v-for="item in goodsListReset"
        @delete="delHand"
        :key="item.schoolId"
      />

      <van-submit-bar
        button-class="btn-class"
        :price="allMoney"
        :disabled="subDisabled"
        button-text="结算"
        @submit="submit"
      >
        <van-checkbox size="20px" checked-color="#B52AF1" v-model="allChecked">全选</van-checkbox>
      </van-submit-bar>
    </div>
    <noData v-else />

  </div>
</template>

<script>
import {
  getCarList ,delCar,getFeeUrl
} from '@/API/shopCar'
import carItem from './carItem'
import noData from './noData'
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
export default {
  data() {
    return {
        goodsList: [],
    goodsListReset: [],
    updating: true, //正在提交 购物车 数据
    };
  },
  components: {carItem,noData},
  computed: {
      allMoney(data) {
      var all = 0
      this.goodsList.forEach(item => {
        if (item.checked) {
          var itemMoney = parseFloat(item.coursePrice) || 0
          all += itemMoney
        }
      })
      return all
    },
    allChecked: {
       get(){
        var all = true
        this.goodsList.forEach(item => {
          if (!item.checked) {
            all = false
          }
        })
           return all
       },
       set(val){
           this.goodsList.forEach(item => {
            item.checked = val
          })
       },
   
    },
    subDisabled(data){
      var all = true
      data.goodsList.forEach(item => {
        if (item.checked) {
          all = false
        }
      })
      return all
    },
  },
  mounted() {
        this.getShopCarList()
  },
  methods: {
      getShopCarList() {
      this.updating = true
      this.goodsList = []
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
        });
      var studentId =this.$store.state.user.userInfo.studentId
      var data = {
        studentId: studentId,
        customerId:this.$store.state.user.userInfo.customerId
      }
          var rand = getUUID()
    var newParams = getEncryptData(data, rand)
      getCarList(newParams).then(data => {
        toast.clear();
        if (data && data.rsCode == 'AAAAAAA') {
          var goodsList = data.data.list || []
          goodsList.forEach(item => {
            item.checked = true
          })
          this.goodsList = goodsList
         this.updating = false
          this.resetGoodsList()
        } else {
          this.$toast(data.rsMsg||'请求失败');
           this.updating = false
        }
      })
    },
    resetGoodsList() {
      var goodsList = this.goodsList
      var carArr = []
      var merNameMap = {}
      goodsList.forEach(item => {
        var schoolId = item.schoolId
        var carItem = merNameMap[schoolId]
        if (carItem) {
          carItem.children.push(item)
        } else {
          var newCarItem = {
            checked: true,
            isTitle: true, //标题
            schoolName: item.schoolName,
            schoolId: item.schoolId,
            children: [item]
          }
          merNameMap[schoolId] = newCarItem
          carArr.push(newCarItem)
        }
      })
      this.goodsListReset = carArr
    },
    delHand(e){
      this.$dialog.confirm({
        title: '提示',
        closeOnPopstate :true,
        message: '确认删除？',
      }).then(() => {
           this.delFetch(e)
        })
    },
    //接口提交删除
    delFetch(e){
      var id =  e.cartId
      var params = {
        "cartIds":[id],
        "customerId":this.$store.state.user.userInfo.customerId
      }
      const toast = this.$toast.loading({
      duration: 0, // 持续展示 toast
      forbidClick: true,
      message: '加载中',
    });
      delCar(params).then(data=>{
        toast.clear();
        if(data && data.rsCode == 'AAAAAAA'){
           this.$toast('删除成功');
          this.delete(e)
        }else{
          this.$toast(data.rsMsg||'请求失败');
        }
      })
    },
    //删除
    delete(e) {
      var carItem = e
      this.goodsList = this.goodsList.filter(item => {
        return item.courseId != carItem.courseId
      })
      this.resetGoodsList()
    },
    //结算按钮
    submit(){
      var items = []
      this.goodsList.forEach(item=>{
        if(item.checked){
          items.push(item.courseId)
        }
      })
      var {userInfo} = this.$store.state.user
      var params={
        "studentId":userInfo.studentId,
        "schoolId":userInfo.schoolId,
        "totalAmt":this.allMoney,
        "payAmt":this.allMoney,
        "orderType":0, //0购物车 1直接购买
        "remark":"",
        "courseIds":items,
        "type":1,
        "customerId":this.$store.state.user.userInfo.customerId
        } 
       const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
      });
      getFeeUrl(params).then(data=>{
        toast.clear();
          if(data&&data.rsCode=='AAAAAAA'){
              window.location.href =data.data.url
          }else{
            this.$toast(data.rsMsg||'请求失败');
          }
      })
    },
  }
};
</script>
<style scoped lang="less">
.wrap{
    background: #fff;
    min-height: 100%;
}
.line{
  height: 35px;
  background: #f4f5f7;
  color: #555555;
  line-height: 35px;
  padding-left: 16px;
  font-size: 12px;
}
/deep/.van-checkbox__label{
  color: #20242A;
  font-size:13px;
font-family:PingFangSC-Regular,PingFang SC;
}
/deep/.van-submit-bar__text{
  color: #20242A;
  font-size:14px;
font-family:PingFangSC-Regular,PingFang SC;
}
/deep/.van-submit-bar__price{
  color: #FE3E23;
  font-size:16px;
font-family:PingFangSC-Medium,PingFang SC;
}
/deep/.van-submit-bar__bar{
  padding-right: 0;
  border-top:1px solid #F4F5F7;
}
/deep/.van-submit-bar__button--danger{
 width: 100px;
 background: #B52AF1;
  border-color:#B52AF1;
  border-radius: 0;
  font-size: 12px;
height: 50px;
}
</style>