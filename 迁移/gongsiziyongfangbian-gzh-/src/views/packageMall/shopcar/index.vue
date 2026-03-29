<template>
  <layout title='购物车'>
    <div class='wrap'>
      <noData v-if='isNoData'></noData>
      <div class='car-list-wrap' v-else>
          <div class='edit-title' >
              <div v-if='!isEdit' @click='editCar()' class='btn-edit'>编辑</div>
            <div v-if='isEdit' @click='cancelEdit()' class='btn-edit'>取消</div>
            <div v-if='isEdit' @click='submitCarList()' class='btn-edit'>完成</div>
          </div>
        <div class='card-wrap'>
          <transition-group tag='div' :name='animationType' >
             <CarItem v-for='item in goodsListReset'
                   :key='item.merchantId'
                   :isEdit='isEdit'
                   @delCarItem='delCarItem'
                   :data='item'/>
          </transition-group>
        </div>

      </div>
    </div>

    <div slot='tabbar' v-if='!isNoData' class='btn-bottom-wrap'>
      <van-submit-bar
        safe-area-inset-bottom
        class='submit-bar-reset'
        :price="getAllPrise"
        :button-text="isEdit?'删除':'结算'"
        :disabled='!payBtnEnable'
        @submit="onSubmit"
      >
        <van-checkbox class='all-check--reset' icon-size='17' checked-color="#f6182a" v-model="allHasChecked">全选</van-checkbox>
      </van-submit-bar>
    </div>
  </layout>
</template>

<script>
    import layout from '@/components/packageMall/layout'
    import noData from './components/no-data'
    // import carGoodsItem from '@/components/packageMall/car-goods-item'

import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
    import CarItem from "./components/CarItem";
    export default {
        name: "packageMallCar",
        data(){
          return{
              goodsList:[],
              goodsListReset:[],
              goodsListCache:'',
              isEdit: false,
              updating:false, //正在提交 购物车 数据
              animationType:'',
          }
        },
        components:{
            layout,noData   ,CarItem
        },
        computed:{
            getAllPrise(){
                var total=0
                this.goodsList.forEach(item=>{
                    if(item.checked){
                        var price = parseFloat(item.price)||0
                        total+=(price*item.goodsNum)
                    }
                })
                return total
            },
            allHasChecked:{
                set(val){
                    this.goodsList.forEach(item=>{
                        item.checked=val
                    })
                },
                get(){
                    var allCheck=true
                    this.goodsList.forEach(item=>{
                        if(!item.checked){
                            allCheck=false
                        }
                    })
                    return allCheck
                },

            },
            payBtnEnable(){
                var hasChecked=false
                this.goodsList.forEach(item=>{
                    if(item.checked){
                        hasChecked=true
                    }
                })
                return (hasChecked || this.isEdit)  && this.goodsList.length>0
            },
            isNoData(){
                return !this.isEdit
                    && this.goodsList.length == 0
                    && !this.updating
            },
            customerId(){
                return this.$store.state.user.userInfo.customerId
            },
            orgId(){
                return this.$store.state.user.userInfo.schoolId
            },
        },
        mounted(){
            this.$store.commit('user/updatecarHasData',false)
            this.init()
        },
        methods:{
            init(){
                this.isEdit=false
                this.updating=false
                this.animationType=''
                setTimeout(()=>{
                    this.animationType = 'del'
                },500)

                this.goodsList=[]
                this.getShopCarList()
            },
            getShopCarList(){
                this.updating=true
                const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...'
                });
                var data = {
                    orgId:this.orgId,
                    customerId:this.customerId,
                }
                    var rand = getUUID()
                  var newParams = getEncryptData(data, rand)
                  this.$API.shopcar.carManager(newParams).then(data => {
                    toast.clear()
                    this.updating=false
                    if (data && data.status == '200') {
                      var goodsList = data.data.goodsList || []
                        goodsList.forEach(item=>{
                            //设置库存最小1
                            item.superAmt = parseFloat(item.superAmt)||0
                            item.goodsNum = parseFloat(item.goodsNum)||0
                            item.checked=true
                        })
                        this.goodsList=goodsList
                        this.resetGoodsList()

                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            /*    var localData=[
                    {
                        "goodsId": "0001",  //商品Id
                        "goodsName": "馒头",  // 商品名称
                        "goodsDesc": "好好吃的馒头",  // 商品简介
                        "goodsNum": 2,  // 商品数量
                        "price": 100,  // 价格
                        "cateId": "001", //商品分类Id
                        "amountTotal": 100,  // 该商品累计销售数量
                        "mailFee": 300,  // 运费
                        "merchantId": "1",  // 商户Id
                        "merchantName": "餐饮一部",  // 商户名称
                        "orderAdddress": "员工保障服务中心二楼",  // 商户地址
                        "superAmt": 20 ,  // 该商品剩余库存，每日最大库存 - 单日销售数量
                        checked:true
                    },
                    {
                        "goodsId": "0002",  //商品Id
                        "goodsName": "馒头2222",  // 商品名称
                        "goodsDesc": "好好吃的馒头",  // 商品简介
                        "goodsNum": 23,  // 商品数量
                        "price": 200,  // 价格
                        "cateId": "001", //商品分类Id
                        "amountTotal": 100,  // 该商品累计销售数量
                        "mailFee": 200,  // 运费
                        "merchantId": "1",  // 商户Id
                        "merchantName": "餐饮二部",  // 商户名称
                        "orderAdddress": "员工保障服务中心二楼",  // 商户地址
                        "superAmt": 20 ,  // 该商品剩余库存，每日最大库存 - 单日销售数量
                        checked:true
                    },

                ]
                setTimeout(()=>{
                    this.goodsList = localData
                },500)*/
            },
            resetGoodsList() {
                var goodsList = this.goodsList
                var carArr = []
                var merNameMap = {}
                goodsList.forEach(item => {
                    item.surplusAmount = parseFloat(item.surplusAmount) || 0
                    item.price = parseFloat(item.price) || 0
                    item.goodsNum = parseFloat(item.goodsNum) || 0
                    var merchantId = item.merchantId
                    var carItem = merNameMap[merchantId]
                    if (carItem) {
                        carItem.children.push(item)
                    } else {
                        var newCarItem = {
                            checked: true,
                            isTitle: true,  //标题
                            merchantName: item.merchantName,
                            merchantId:item.merchantId,
                            children: [item]
                        }
                        merNameMap[merchantId] = newCarItem
                        carArr.push(newCarItem)
                    }
                })
                this.goodsListReset = carArr
            },

            editCar(){
                this.isEdit = true
                this.goodsListCache = JSON.stringify(this.goodsList)
            },

            delCarItem(carItem){
                this.goodsList= this.goodsList.filter(item=>{
                    return item.goodsId != carItem.goodsId
                })
                this.resetGoodsList()
            },
            //更新购物车数据
            submitCarList(){
               this.isEdit=false
               this.updating=true
                const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...',
                    forbidClick:true,
                });

                var goodsList = []
                this.goodsList.forEach(item=>{
                    var goods = {
                        goodsId:item.goodsId,
                        goodsNum:item.goodsNum
                    }
                    goodsList.push(goods)
                })
                var data = {
                    "customerId": this.customerId, // 客户Id
                    "operationType": "2",  // 操作类型, 1-添加、2-修改
                    goodsList:goodsList
                }
                this.$API.searchgoods.addCar(data).then(data => {
                    toast.clear()
                    this.updating=false
                    if (data && data.status == '200') {
                        this.$toast('修改成功')
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            },
            //取消编辑
            cancelEdit(){
                this.isEdit=false
                this.goodsList = JSON.parse(this.goodsListCache)
                this.resetGoodsList()

            },
            //点击提交或全部删除
            onSubmit(){
               if(this.isEdit){
                   this.goodsList=[]
                   this.resetGoodsList()
                   return
               }
               var goodsList = []
                goodsList =  this.goodsList.filter(item=>{
                    return item.checked
                })
                var merMap = {}
                var i = 0
                goodsList.forEach(item=>{
                    var merItem = merMap[item.merchantId]
                    if(!merItem){
                        i++
                        merMap[item.merchantId] = true
                    }
                })
                if(i>1){
                    this.$toast('所选商品属于多个商户，请分开下单')
                    return;
                }
              sessionStorage.goodsList = JSON.stringify(goodsList)
              this.$router.push({
                  name:'packageMall/orderfill'
              })
            }
        }
    }
</script>

<style lang='less' scoped>
 .wrap{
   flex: 1;
   width: 100%;
   display: flex;
   flex-direction: column;
 }
  .car-list-wrap{
    display: flex;
    flex-direction: column;
    flex: 1;
    overflow: hidden;
  }
  .edit-title{
    height: 35px;
    line-height: 35px;
    text-align: right;
    box-sizing: border-box;
    padding: 0 10px;
    position: relative;
    z-index: 2;
    background: #f0f0f0;
  }
  .card-wrap{
    flex: 1;
    overflow: hidden;
    overflow-y: auto;
    box-sizing: border-box;
    padding-bottom: 10px;
    -webkit-overflow-scrolling: touch;
  }
  .btn-bottom-wrap{
    height: 50px;
    position: relative;
  }
  .submit-bar-reset{
    box-sizing: border-box;
    padding-left: 5px;
    border-top: solid 1px #f0f0f0;
  }
  .btn-edit{
    display: inline-block;
    padding: 0 5px;
    font-size: 15px;
    margin-left: 5px;
  }
  .btn-edit:active{
    background: #d6d6d6;
  }
  /*购物车列表*/
  .car-item{
    display: flex;
    background: #fff;
    margin-bottom: 5px;
    position: relative;
    z-index: 2;
  }
  .check-wrap{
    display: flex;
    align-items: center;
    box-sizing: border-box;
    padding-left: 4px;
  }
  .card-goods-item{
    flex: 1;
  }
  .btn-del{
    width: 50px;
    background: #b51b27;
    font-size: 13px;
    color: #fff;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: space-around;
  }
.all-check--reset{
  padding-left: 6px;
}

 /*.v-enter,
 .v-leave-to{
   opacity:0;
   transform: translateX(80px);
 }
 .v-enter-active,
 .v-leave-active{
   transition:all 0.2s ease;
 }
 .v-move{    !*下面的 .v-move和.v-leave-active 配合使用，能够实现列表后续的元素渐渐飘上来的效果*!
   transition:all 0.2s ease;
 }
 .v-leave-active{
   position:absolute;
 }
*/
 .del-enter,
 .del-leave-to{
   opacity:0;
   transform: translateX(20px);
 }
 .del-enter-active,
 .del-leave-active{
   transition:all 0.25s linear;
 }
 .del-move{    /*下面的 .v-move和.v-leave-active 配合使用，能够实现列表后续的元素渐渐飘上来的效果*/
   transition:all 0.25s linear;
 }
 .del-leave-active{
   position:absolute;
   z-index: 1;
   width: 100%;
 }
</style>
