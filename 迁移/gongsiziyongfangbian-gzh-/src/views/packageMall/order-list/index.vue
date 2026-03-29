<template>
  <layout title='我的订单'>
    <div class='wrap'>
      <van-list
        v-model="loading"
        :finished="finished"
        finished-text="没有更多了"
        :error.sync="error"
        error-text="请求失败，点击重新加载"
        @load="init"
      >
        <OrderItem
          v-for='item in orderList'
          :data='item'
          :key='item.orderId + item.goodsId'
          @upDateList='upDateList'
        />
      </van-list>
    </div>
  </layout>
</template>

<script>
    import layout from '@/components/packageMall/layout'
    import OrderItem from "./OrderItem";
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
    export default {
        name: "index",
        data() {
            return {
                orderList: [],
                loading: false,
                error: false,
                finished: false,
                currentPage: 1,
                pageSize: 5
            }
        },
        computed: {
            orgId() {
                return this.$store.state.user.userInfo.schoolId
            },
            customerId() {
                return this.$store.state.user.userInfo.customerId
            },

        },
        components: {
            layout, OrderItem
        },
        mounted() {

        },
        methods: {
            init() {
                this.loading = true
                this.finished = false
                this.error = false
                var params = {
                    orgId: this.orgId,
                    customerId: this.customerId,
                    pageNo: this.currentPage,
                    pageSize: this.pageSize,
                }
                var page = this.currentPage
                var orderList = this.orderList
                    var rand = getUUID()
                var newParams = getEncryptData(params, rand)
                this.$API.orderlist.getOrderList(newParams).then(data => {
                    this.loading = false
                    if (data && data.status == '200') {
                        var finished = false
                        if (data.data.length < this.pageSize) {
                            finished = true
                        }

                        if (page == 1) {
                            orderList = data.data
                        } else {
                            orderList = orderList.concat(data.data)
                        }

                        this.orderList = orderList
                        this.finished = finished
                        this.currentPage++
                    } else {
                        this.error = true
                        this.loading = false
                        this.finished = false
                    }
                })
                /*  var localData=[
                      {
                          "orderId": "221522112",  // 订单Id
                          "orderCode": "2312321321",  // 订单编号
                          "orderState": 0,  // 订单状态： 0：待支付；1：交易完成；2：交易取消；3：交易中；4：交易失败；
                          "purchaseTypeNum": 1,  // 该订单购买商品数量
                          "goodsId": "21312321",  // 商品Id
                          "goodsName": "馒头",  // 商品名称
                          "goodsNum": 2,  // 商品数量
                          "goodsDesc": "好好吃的馒头",  // 商品描述
                          "picUrl": "/opt/mall/a.jpg",   // 商品图片
                          "merchantId": "1",   // 商户Id
                          "merchantName": "商户一",   // 商户名称
                          "price": 20.00,  // 商品价格
                          "totalAmt": 20.00,  // 订单价格
                          "payAmt": 23.00,   // 实际支付价格
                          "mailFee": 3.00,  // 运费
                          "merchantExist": 0  // 0是1否(merchantName为机构名称)
                      },
                      {
                          "orderId": "224122113",  // 订单Id
                          "orderCode": "2312321321",  // 订单编号
                          "orderState": 1,  // 订单状态： 0：待支付；1：交易完成；2：交易取消；3：交易中；4：交易失败；
                          "purchaseTypeNum": 1,  // 该订单购买商品数量
                          "goodsId": "21312321",  // 商品Id
                          "goodsName": "馒头",  // 商品名称
                          "goodsNum": 2,  // 商品数量
                          "goodsDesc": "好好吃的馒头",  // 商品描述
                          "picUrl": "/opt/mall/a.jpg",   // 商品图片
                          "merchantId": "1",   // 商户Id
                          "merchantName": "商户一",   // 商户名称
                          "price": 20.00,  // 商品价格
                          "totalAmt": 20.00,  // 订单价格
                          "payAmt": 23.00,   // 实际支付价格
                          "mailFee": 3.00,  // 运费
                          "merchantExist": 0  // 0是1否(merchantName为机构名称)
                      },
                      {
                          "orderId": "22131221113",  // 订单Id
                          "orderCode": "23123213221",  // 订单编号
                          "orderState":5,  // 订单状态： 0：待支付；1：交易完成；2：交易取消；3：交易中；4：交易失败；
                          "purchaseTypeNum": 1,  // 该订单购买商品数量
                          "goodsId": "21312321",  // 商品Id
                          "goodsName": "馒头",  // 商品名称
                          "goodsNum": 2,  // 商品数量
                          "goodsDesc": "好好吃的馒头",  // 商品描述
                          "picUrl": "/opt/mall/a.jpg",   // 商品图片
                          "merchantId": "1",   // 商户Id
                          "merchantName": "商户一",   // 商户名称
                          "price": 20.00,  // 商品价格
                          "totalAmt": 20.00,  // 订单价格
                          "payAmt": 23.00,   // 实际支付价格
                          "mailFee": 3.00,  // 运费
                          "merchantExist": 0  // 0是1否(merchantName为机构名称)
                      },
                      {
                          "orderId": "2212212113",  // 订单Id
                          "orderCode": "2312321321",  // 订单编号
                          "orderState": 6,  // 订单状态： 0：待支付；1：交易完成；2：交易取消；3：交易中；4：交易失败；
                          "purchaseTypeNum": 1,  // 该订单购买商品数量
                          "goodsId": "21312321",  // 商品Id
                          "goodsName": "馒头",  // 商品名称
                          "goodsNum": 2,  // 商品数量
                          "goodsDesc": "好好吃的馒头",  // 商品描述
                          "picUrl": "/opt/mall/a.jpg",   // 商品图片
                          "merchantId": "1",   // 商户Id
                          "merchantName": "商户一",   // 商户名称
                          "price": 20.00,  // 商品价格
                          "totalAmt": 20.00,  // 订单价格
                          "payAmt": 23.00,   // 实际支付价格
                          "mailFee": 3.00,  // 运费
                          "merchantExist": 0  // 0是1否(merchantName为机构名称)
                      },

                  ]
                  setTimeout(()=>{
                      this.orderList = localData
                  },500)*/
            },
            upDateList() {
                this.loading = true
                this.finished = false
                this.error = false
                this.currentPage = 1
                this.init()
            }
        }
    }
</script>

<style scoped>
  .wrap {
    flex: 1;
    overflow: hidden;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    background: #fff;
    box-sizing: border-box;
    padding: 10px 15px;
  }
</style>
