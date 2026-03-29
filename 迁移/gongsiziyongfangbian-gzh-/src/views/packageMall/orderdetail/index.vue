<template>
  <div>
    <layout title='订单详情'>
      <div class='detail-wrap'>
        <div class='title'>
          <div @click='goMerHome()' class='title-mername'>
            <span style='margin-right: 10px'>
<!--              职工餐厅-->
                          {{data.merchantName}}
            </span>
            &nbsp;<van-icon v-if='data.merchantExist == "0"' name="arrow"/>
          </div>
          <div class='title-order-status'>
            <!--          交易完成-->
            {{orderStatus}}
          </div>
        </div>
        <orderGoodsItem v-for='item in data.orderList'
                   :key='item.goodsId'
                   :data='item'
                   class='goods-item-wrap'/>

        <div class='group-wrap'>
               <van-cell title-class='cell-title--reset'
                    value-class='cell-value--reset'
                    title="取餐码"
                    v-if='data.mealCode'
                    :value="data.mealCode"/>
          <van-cell title-class='cell-title--reset'
                    value-class='cell-value--reset'
                    title="订单编号"
                    :value="data.orderCode"/>

          <van-cell title-class='cell-title--reset'
                    title="下单时间"
                    :value="data.createTime"/>

          <van-cell title-class='cell-title--reset'
                    title="支付时间"
                    v-if='data.payTime'
                    :value="data.payTime"/>
           <van-cell 
                    v-if='data.payTime'
                    title-class='cell-title--reset'
                    title="支付方式"
                    value="校园账户"/>
        </div>
        
        <div class='group-wrap'>
          <van-cell title-class='cell-title--reset'
                    value-class='cell-value--reset'
                    title="配送方式"
                    :value="recType(data.recType)"/>
          <van-cell 
                    v-if="!isDeliver"
                    title-class='cell-title--reset'
                    value-class='cell-value--reset'
                    title="就餐方式"
                    :value="eatTypeVal(data.eatType)"/>

          <van-cell title-class='cell-title--reset'
                    title="买家留言">
            <div class='fonts--reset' >{{data.note}}</div>
          </van-cell>

          <van-cell title-class='cell-title--reset'
                    :title="isDeliver?'配送地址':'自提地点'">
            <div class='fonts--reset' >{{data.recAddress}}</div>
          </van-cell>

          <van-cell v-if='data.pickUpDate&&!isDeliver'
                    title-class='cell-title--reset'
                    title="自提日期"
                    :value="data.pickUpDate"/>

          <van-cell v-if='data.pickUpTime&&!isDeliver'
                    title-class='cell-title--reset'
                    title="自提时间"
                    :value="data.pickUpTime"/>

          <van-cell
            v-if='isDeliver'
            title-class='cell-title--reset'
            title="收货人"
            :value="data.revName"/>
          <van-cell
            v-if='isDeliver'
            title-class='cell-title--reset'
            title="手机号码"
            :value="data.recTel"/>
        </div>

        <div class='group-wrap'>
          <van-cell title-class='cell-title--reset'
                    value-class='cell-value--reset'
                    title="商品金额">
            <div>
              &yen; <priceFormate :value='data.totalAmt'/>
            </div>
          </van-cell>

          <van-cell title-class='cell-title--reset'
                    value-class='cell-value--reset'
                    title="运费">
            <div>
              &yen; <priceFormate :value='data.mailFee'/>
            </div>
          </van-cell>

          <van-cell title-class='cell-title--reset'
                    value-class='cell-value--reset'
                    title="订单金额">
            <div>
              &yen; <priceFormate :value='data.payAmt'/>
            </div>
          </van-cell>
        </div>
      </div>

      <div class='tabbar-wrap' slot='tabbar'>
        <van-tabbar safe-area-inset-bottom>

          <div class='tabbar-btn--wrap'>
            <van-button v-if='moreOrder' @click='oneMorePay()' size='small' class='btn--reset'>再来一单</van-button>
            <van-button v-if='isWaitPay' @click='payOrderHandler' size='small' class='btn--reset'>付款</van-button>
            <van-button v-if='isWaitPay' @click='cancekOrderHandler()' size='small' class='btn--reset'>取消</van-button>
            <van-button v-if='isWaitAccept' @click='confirmOrder()' size='small' class='btn--reset'>确认收货</van-button>
            <van-button v-if='resetFill' @click='refund()' size='small' class='btn--reset'>退款</van-button>

            <van-button v-if='isRefund' disabled size='small' class='btn--reset'>退款中</van-button>
            <van-button v-if='refundFail' disabled  size='small' class='btn--reset'>退款失败</van-button>
            <van-button v-if='refundSuccess' disabled  size='small' class='btn--reset'>退款成功</van-button>
            <van-button v-if='isClose' disabled size='small' class='btn--reset'>交易关闭</van-button>
          </div>
        </van-tabbar>
      </div>
    </layout>
    <passwd-input-pay
      :visible.sync='showPayInpPwd'
      :orderId='data.orderId'
      @paySuccess='paySuccess'
    />
    <passwd-input
      :visible.sync='showCancel'
      @inputComplete='cancelOrder'
    />
  </div>
</template>

<script>
    import layout from '@/components/packageMall/layout'
    import orderGoodsItem from '@/components/packageMall/order-goods-item'
    import priceFormate from '@/components/packageMall/price-formate'
    import passwdInput from '@/components/packageMall/passwd-input'
    import passwdInputPay from '@/components/packageMall/passwd-input-pay'
    import {hexMD5} from "@/utils/encode/MD5";
    import {changeTitle} from "@/utils";
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
    export default {
        name: "index",
        data() {
            return {
                showPayInpPwd: false, // 支付
                showCancel: false,  //取消
                orderId: '',
                merchantId:"",
                // data: {
                //     "orderId": "22122112",  // 订单Id
                //     "orderCode": "2312321321",  // 订单编号
                //     "totalAmt": 2323.00,   // 商品价格
                //     orderState: 6,
                //     merchantId: 1,
                //     "createTime": '2019-11-20 17:59:59',  // 下单时间yyyy-MM-dd HH:mm:ss
                //     "payTime": '2019-11-20 18:59:59',  // 支付时间yyyy-MM-dd HH:mm:ss
                //     "payAmt": 20.00,  // 实际支付金额
                //     "revName": "hz",   // 收货人姓名
                //     "recAdddress": "江苏省南京市",  // 收货地址
                //     "recTel": "12359433156",  // 收货电话
                //     "note": "太好吃啦啦啦",   // 买家留言
                //     "merchantExist": 0,  // 0是1否(merchantName为机构名称)
                //     "merchantName": "商户一",  // 商户名称
                //     "recType": 1,  // 取货方式，0自取，1配送
                //     "orderList": [
                //         {
                //             "goodsId": "121231",  // 商品Id
                //             "goodsName": "馒头",  // 商品名称
                //             "goodsNum": 12,  // 商品数量
                //             "goodsDesc": "好好吃的馒头",  // 商品描述
                //             "picUrl": "/opt/mall/a.jpg",  // 商品图片路径
                //             "price": 20.00  // 商品价格
                //         }
                //     ]
                // },
                data:{},
            }
        },
        components: {
            layout, orderGoodsItem, priceFormate, passwdInput, passwdInputPay
        },
        computed: {
            orderStatus() {
                var status = this.data.orderState
                var initStatus = {
                    '0': '待支付',
                    '1': '交易完成',
                    '2':'交易取消',
                    '3':'退款中',
                    '4':'退款失败',
                    '5': '待收货',
                    '6': '交易关闭',
                    '7': '退款成功',
                }
                return initStatus[status] || status
            },
            //是配送
            isDeliver() {
                return this.data.recType == '1'
            },
            isWaitPay() {
                return this.data.orderState == '0'
            },
            isWaitAccept() { //待收货
                return this.data.orderState == '5'
            },
            moreOrder() {//再来一单
                return this.data.orderState == '1'
                    || this.data.orderState == '2'
            },
            resetFill() { //可以退款
                var status = this.data.orderState == '1'
                    ||this.data.orderState == '5'
                if(status){
                    //判断在可退款时间内
                    var refundTime = ''
                    try{
                        refundTime =this.data.orderList[0].refundTime
                    }catch (e) {}
                    return  refundTime != '0'
                }
                return false
            },
            //退款中
            isRefund(){
                return this.data.orderState == '3'
            },
            //退款失败
            refundFail(){
                return this.data.orderState == '4'
            },
            //退款成功
            refundSuccess(){
                return this.data.orderState == '7'
            },
            isClose(){
                return this.data.orderState == '6'
            },
            recType() {
                return recType => {
                    var type = {
                        '0': '自提',
                        '1': '配送'
                    }
                    return type[recType] || recType
                }
            },
            eatTypeVal(){
                 return key => {
                    var type = {
                        '0': '堂食',
                        '1': '外带'
                    }
                    return type[key] || key
                }
            },
            //商品总价格
            // getPayPrice() {
            //     var total = 0
            //     var orderList = this.data.orderList || []
            //     orderList.forEach(item => {
            //         var price = parseFloat(item.price) || 0
            //         total += (price * item.goodsNum)
            //     })
            //     return total
            // },
            // // 所需运费
            // mailFee() {
            //     var mailFee = 0
            //     var merList = {}
            //     if (this.isDeliver) {
            //         var orderList = this.data.orderList || []
            //         orderList.forEach(item => {
            //             if (!merList[item.merchantId]) {
            //                 var itemMailFee = item.mailFee || 0
            //                 mailFee += parseFloat(itemMailFee)
            //                 merList[item.merchantId] = true
            //             }
            //         })
            //     }
            //     return mailFee
            // },
            // // 加上运费
            // totalPrice() {
            //     return this.getPayPrice + this.mailFee
            // },
            orgId(){
                return this.$store.state.user.userInfo.schoolId
            },
            customerId(){
                return this.$store.state.user.userInfo.customerId
            },
        },
        mounted() {
            changeTitle('订单详情')
            this.init()
        },
        methods: {
            init() {
                this.orderId = this.$route.query.orderId || ''
                this.merchantId = this.$route.query.merchantId|| ''
                this.getOrderInfo()
            },
            //获取订单详情
            getOrderInfo() {
                const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...',
                    forbidClick: true,
                });
                var data = {
                    orderId:this.orderId,
                    orgId:this.orgId,
                    customerId:this.customerId,
                    merchantId:this.merchantId,
                }
                this.$API.orderlist.getOrderInfo(data).then(data => {
                    toast.clear()
                    if (data && data.status == '200') {
                        this.data = data.data
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            },
            //取消订单
            cancekOrderHandler() {
                this.$dialog.confirm({
                    title: '提示',
                    message: '确认取消？',
                }).then(() => {
                    this.showCancel = true
                })
            },
            //取消
            cancelOrder(pwd) {
                var pwd = pwd
                var lowPwd = hexMD5(pwd); //密码加密
                var enPwd = lowPwd.toUpperCase()
                var params = {
                    "customerId": this.customerId,
                    "operationType": 1,//1 取消
                    "orderId": this.data.orderId,
                    password: enPwd,
                    orgId:this.orgId,
                }
                this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
                const toast = this.$toast.loading({
                    duration: 0, // 持续展示 toast
                    message: '加载中...',
                    forbidClick: true,
                });
                this.$API.orderlist.orderManager(newParams).then(data => {
                    toast.clear()
                    if (data && data.status == '200') {
                        this.$toast('订单已取消');
                        setTimeout(()=>{
                            this.getOrderInfo()
                        },1000)
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })

            },
            confirmOrder() {
                this.$dialog.confirm({
                    title: '提示',
                    message: '确认收货？',
                    closeOnPopstate: true

                }).then(() => {
                    this.subConfirmOrder()
                })
            },
            //确认收货
            subConfirmOrder() {
                var params = {
                    "customerId": this.customerId,
                    "operationType": 2,//2 确认收货
                    "orderId": this.data.orderId,
                }
                 this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
                const toast = this.$toast.loading({
                    duration: 0, // 持续展示 toast
                    message: '加载中...',
                    forbidClick: true,
                });
                this.$API.orderlist.orderManager(newParams).then(data => {
                    toast.clear()
                    if (data && data.status == '200') {
                        this.$toast('已确认收货');
                        setTimeout(() => {
                            this.init()
                        }, 1000)
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            },
            payOrderHandler() {
                this.showPayInpPwd = true
            },
            paySuccess(orderId) {
                this.$router.replace({
                    name:'packageMall/paysuccess',
                    query:{
                        orderId:orderId,
                        money:this.data.payAmt,
                        // money:this.totalPrice, //修改为从 接口中拿数据
                    }
                })
            },
            //退款
            refund() {
                var merId = ''
                try{
                   merId = this.data.orderList[0].merchantId
                }catch (e) {}
                this.$router.push({
                    name: 'packageMall/refund',
                    query: {
                        orderId: this.orderId,
                        orderCode:this.data.orderCode,
                        money: this.data.totalAmt,
                        // money: this.getPayPrice, //修改为从 接口中拿数据
                        merchantId:merId
                    }
                })
            },
            goMerHome() {
                var isMerId = this.data.merchantExist =='0'
                if(!isMerId){
                    return
                }
                try{
                    var merId = this.data.orderList[0].merchantId
                    this.$router.push({
                        name: 'packageMall/merhome',
                        query: {
                            merchantId: merId,
                            merchantName:this.data.merchantName
                        }
                    })
                }catch (e) {}
            },
            //再来一单
            oneMorePay() {
                try{
                    var merId = this.data.orderList[0].merchantId
                    this.$router.push({
                        name: 'packageMall/orderfill',
                        query: {
                            orderId: this.data.orderId,
                            merchantId: merId,
                        }
                    })
                }catch (e) {}

            }
        }
    }
</script>

<style scoped>
  .detail-wrap {
    flex: 1;
  }

  .title {
    display: flex;
    box-sizing: border-box;
    padding: 0 10px;
    padding-left: 0;
    font-size: 13px;
    height: 30px;
    align-items: center;
  }

  .title-mername {
    flex: 1;
    box-sizing: border-box;
    margin-right: 5px;
    display: flex;
    align-items: center;
    height: 30px;
    padding-left: 10px;
  }

  .title-mername:active {
    background: #e0e0e0;
  }

  .title-order-status {
    color: #d31625;
  }

  .goods-item-wrap {
    background: #fff;
    margin-bottom: 5px;
    box-sizing: border-box;
    margin-bottom: 6px;
    padding: 10px 15px;
  }

  .cell-title--reset {
    /*min-width: 65px;*/
    /*max-width: 65px;*/
    flex: 0 0 65px;
  }

  .group-wrap {
    margin-bottom: 10px;
  }

  .tabbar-wrap {
    height: 50px;
  }

  .tabbar-btn--wrap {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    box-sizing: border-box;
    padding: 0 30px;
    flex-flow: row-reverse;
  }

  .btn--reset {
    display: block;
    width: 35%;
    padding: 5px 0px;
    height: auto;
    border-radius: 4px;
    font-size: 14px;
  }
  .fonts--reset{
    float: right;
    text-align: left;
  }
</style>
