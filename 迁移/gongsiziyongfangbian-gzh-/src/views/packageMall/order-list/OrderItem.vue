<template>
  <div class='order-item-wrap'>
    <div class='mer-title'>
      <div class='mer-name'>
        {{data.merchantName}}
      </div>
      <div class='mer-status'>
        {{orderStatus}}
      </div>
    </div>
    <orderGoodsItem
      :data='data'
      @click.native='getOrderInfo()'/>
    <div class='des' >
       <div class='des-btn' @click='getOrderInfo()'>
         查看更多
       </div>
    </div>
    <div class='line line-mar'></div>
    <div class='all-wrap'>
      共{{data.purchaseTypeNum}}件商品 合计：
      <span class='all-money'>
          &yen; <price-formate :value='data.payAmt'/>
        </span>
    </div>
    <div class='btn-wrap'>
      <div v-if='isWaitPay' @click='cancelConfirm()' class='btn-item'>
        取消
      </div>
      <div v-if='isWaitPay' @click='pay' class='btn-item'>
        付款
      </div>
      <div @click='refund()' v-if='resetFill' class='btn-item'>
        退款
      </div>
      <div v-if='moreOrder' @click='oneMore()' class='btn-item'>
        再来一单
      </div>
      <div v-if='isWaitAccept' @click='confirmOrder()' class='btn-item'>
        确认收货
      </div>
      <div v-if='isRefund' class='btn-item btn-disabled'>
        退款中
      </div>
      <div v-if='refundFail' class='btn-item btn-disabled'>
        退款失败
      </div>
      <div v-if='refundSuccess' class='btn-item btn-disabled'>
        退款成功
      </div>
      <div v-if='isClose' class='btn-item btn-disabled'>
        交易关闭
      </div>
    </div>
    <passwd-input-pay
      :visible.sync='showPwd'
      :orderId='data.orderId'
      @paySuccess='paySuccess'
    />
    <passwdInput
      :visible.sync = 'orderCancelVisible'
      @inputComplete='cancelOrder'
    />
  </div>
</template>

<script>
    import orderGoodsItem from '@/components/packageMall/order-goods-item'
    import passwdInput from '@/components/packageMall/passwd-input'
    import priceFormate from '@/components/packageMall/price-formate'
    import passwdInputPay from '@/components/packageMall/passwd-input-pay'
    import {hexMD5} from "@/utils/encode/MD5";
    import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
    export default {
        name: "packageMallOrderItem",
        data() {
            return {
                showPwd: false, //支付
                orderCancelVisible:false,//取消
            }
        },
        props: {
            data: {
                type: Object,
                default: () => {
                    return {}
                }
            }
        },
        computed: {
            orderStatus() {
                var status = this.data.orderState
                var initStatus = {
                    '0': '待支付',
                    '1': '交易完成',
                    '2':'交易取消', //已去除此状态
                    '3':'退款中',
                    '4':'退款失败',
                    '5': '待收货',
                    '6': '交易关闭',
                    '7': '退款成功',
                }
                return initStatus[status] || status
            },
            isWaitPay() {
                return this.data.orderState == '0'
            },
            isWaitAccept(){ //待收货
                return this.data.orderState == '5'
            },
            moreOrder(){//再来一单
                return this.data.orderState == '1'
                || this.data.orderState == '2'
            },

            resetFill(){ //可以退款 状态
                var status = this.data.orderState == '1'
                    ||this.data.orderState == '5'
                if(status){
                    //判断在可退款时间内 为0不可退
                    return  this.data.refundTime != '0'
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
            customerId() {
                return this.$store.state.user.userInfo.customerId
            },
             orgId(){
                return this.$store.state.user.userInfo.schoolId
            },
            
        },
        components: {
            orderGoodsItem, passwdInputPay, priceFormate,passwdInput
        },
        mounted() {
        },
        methods: {
            pay() {
                this.showPwd = true
            },
            paySuccess(orderId) {
                this.$router.push({
                    name:'packageMall/paysuccess',
                    query:{
                        orderId:orderId,
                        money:this.data.payAmt,
                    }
                })
            },
            cancelConfirm() {
                this.$dialog.confirm({
                    title: '提示',
                    message: '确认取消订单？',
                    closeOnPopstate: true

                }).then(() => {
                    //前端删除
                    this.orderCancelVisible = true
                })
            },
            //退款
            refund(){
                this.$router.push({
                    name:'packageMall/refund',
                    query:{
                        orderId:this.data.orderId,
                        orderCode:this.data.orderCode,
                        money:this.data.totalAmt,
                        merchantId:this.data.merchantId,
                    }
                })
            },
            cancelOrder(pwd) {
                var pwd = pwd
                var lowPwd =hexMD5(pwd); //密码加密
                var enPwd = lowPwd.toUpperCase()
                var params = {
                    "customerId": this.customerId,
                    "operationType": 1,//1 取消
                    "orderId": this.data.orderId,
                    password:enPwd,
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
                        this.$emit('upDateList')
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })

            },
            confirmOrder(){
                this.$dialog.confirm({
                    title: '提示',
                    message: '确认收货？',
                    closeOnPopstate: true

                }).then(() => {
                    this.subConfirmOrder()
                })
            },
            subConfirmOrder(){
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
                        this.$emit('upDateList')
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            },
            getOrderInfo() {
                this.$router.push({
                    name: 'packageMall/orderdetail',
                    query: {
                        orderId: this.data.orderId,
                        merchantId: this.data.merchantId || '',
                    }
                })
            },
            oneMore() {
                this.$router.push({
                    name: 'packageMall/orderfill',
                    query: {
                        orderId: this.data.orderId,
                        merchantId: this.data.merchantId || '',
                    }
                })
            },
        }
    }
</script>

<style scoped>
  .order-item-wrap {
    box-sizing: border-box;
    padding: 16px;
    padding-top: 12px;
    margin-bottom: 15px;
    border-radius: 5px;
    background: #fff;
    box-shadow: 0 0 6px rgba(0,0,0,0.06);
  }

  .mer-title {
    display: flex;
    align-items: flex-end;
    margin-bottom: 14px;
  }

  .mer-name {
    font-size: 16px;
    color: #20242a;
    flex: 1;
    font-weight: bold;
  }

  .mer-status {
    font-size: 14px;
    color: #f6182a;
  }

  .des {
    margin-top: 10px;
    font-size: 12px;
    color: #91959a;
    text-align: right;
    position: relative;
    right: -5px;
  }
   .des-btn{
     display: inline-block;
     padding: 0 5px;
   }
   .des-btn:active{
     background: #eaeaea;
   }
  .all-wrap {
    text-align: right;
    font-size: 12px;
    color: #91959a;
  }

  .all-money {
    font-size: 16px;
    color: #20242a;
    margin-left: 30px;
  }

  .btn-wrap {
    display: flex;
    justify-content: flex-end;
    margin-top: 15px;
  }

  .btn-item {
    font-size: 14px;
    width: 80px;
    height: 30px;
    box-sizing: border-box;
    text-align: center;
    line-height: 30px;
    color: #f6182a;
    border: solid 1px #f6182a;
    border-radius: 15px;
    margin-left: 8px;
  }

  .btn-item:active {
    background: rgba(246, 24, 42, 0.05);
  }
  .line-mar{
    margin-top: 12px;
   padding-bottom: 12px;
  }
  .line{
    position: relative;
  }
  .line:after{
    position: absolute;
    box-sizing: border-box;
    content: ' ';
    pointer-events: none;
    top: -50%;
    right: -50%;
    bottom: -50%;
    left: -50%;
    border: 0 solid #e4eaee;
    transform: scale(0.5);
    border-top-width: 1px;
  }
  .btn-disabled{
    opacity: 0.5;
  }
</style>
