<template>
  <layout title='123'>
    <div class='wrap'>
      <div class='img-wrap'>
        <div class='img-big'>
          <imgLoad v-if='!goodsInfo.picUrl' :src="goodsInfo.picUrl"></imgLoad>
          <div style='width: 100%;height: 100%'  v-else>
            <imgLoad :src="goodsInfo.picUrl"></imgLoad>
          </div>
        </div>
      </div>
      <div class='goods-info'>
        <div class='money'>
         &yen; <priceFormate :value='goodsInfo.price'></priceFormate>
        </div>
        <div class='name'>
<!--          {{goodsInfo.goodsDesc}}-->
          <van-field
            style='padding: 0;background: none'
            v-model="goodsInfo.goodsDesc"
            rows="1"
            autosize
            readonly
            type="textarea"
          />
        </div>

        <div class='last'>
          售出：{{goodsInfo.amountTotal}} | 剩余：{{goodsInfo.superAmt}}

        </div>
      </div>
      <div class='cell-wrap'>
        <van-cell title="商品编码" :value="goodsInfo.goodsCode"/>
        <van-cell title="商品分类" :value="goodsInfo.cateName"/>
        <van-cell @click='getMerInfo()' is-link title="商户" :value="goodsInfo.merchantName"/>
      </div>
    </div>
    <div class='bottom' slot='tabbar'>
      <!-- <van-tabbar
        :fixed='true'
        safe-area-inset-bottom>
        <div @click='getCardInfo()' class='car-wrap'>
          <van-icon :dot='carHasData' name="shopping-cart-o"/>
        </div>
        <div class='btn-wrap'>
          <van-button @click='addCar()' class='btn--reset' size="small" type="default">加入购物车</van-button>
        </div>
        <div class='btn-wrap'>
          <van-button @click='buyNow()' class='btn--reset' size="small" type="danger">立即购买</van-button>
        </div>
      </van-tabbar> -->

         <van-goods-action>
          <van-goods-action-icon :dot='carHasData'  icon="cart-o" text="购物车" @click='getCardInfo()' />
          <van-goods-action-button text="加入购物车" type="warning" @click='addCar()' />
          <van-goods-action-button  type="danger" text="立即购买" @click='buyNow()' />
        </van-goods-action>
    </div>
  </layout>
</template>

<script>
    import layout from '@/components/packageMall/layout'
    import priceFormate from '@/components/packageMall/price-formate'
    import imgLoad from '@/components/packageMall/img-load'
    import {changeTitle} from '@/utils'

    export default {
        name: "index",
        data() {
            return {
                goodsId: '',
                goodsInfo:    {
                    "goodsId": "",   // 商品Id
                    "goodsName": "",   //商品名称
                    "goodsDesc": "",  // 商品描述
                    "picUrl": "", // 商品图片路径
                    "cateId": "",// "分类Id"
                    "cateName": "",  // 分类名称
                    "merchantId": "",  // 商户Id
                    "merchantName": "",  // 商户名称
                    "orderAddress": "",  // 商户地址
                    "recName": "",  // 收货人
                    "recAddress": "",  // 收货地址
                    "recTel": "",  // 收货电话号码
                    "pirce": '',  // 商品价格
                    "amountTotal": 0,  // 该商品累计销售数量
                    "superAmt": 0,   // 该商品剩余库存，每日最大库存 - 单日销售数量
                    "mailFee": 0  // 邮费
                },
                goodsName:'',
                cardGoodsNum:0
            }
        },
        components: {
            layout,priceFormate,imgLoad
        },
        computed: {
            carHasData() {
                return this.$store.state.user.carHasData
            },
            customerId(){
                return this.$store.state.user.userInfo.customerId
            },
        },
        created(){
        },
        mounted() {
            this.init()
        },
        methods: {
            init() {
                this.goodsId = this.$route.query.goodsId || ''
                this.goodsName = this.$route.query.goodsName || ''
                changeTitle(this.goodsName)
                var goods = sessionStorage.goodsInfo || '{}'
                this.goodsInfo = JSON.parse(goods)
                /*  var title = this.goodsInfo.goodsName|| ''
                  changeTitle(title)*/
            },
            addCar() {
                var superAmt= parseFloat(this.goodsInfo.superAmt)|| 0
                if(superAmt<=0){
                    this.$toast("商品已售完")
                    return
                }
                var cardGoodsNum = this.cardGoodsNum
                if(cardGoodsNum>=superAmt){
                    this.$toast("添加数量不可大于库存")
                    return
                }
                const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...',
                });
                var goods = {
                    goodsId:this.goodsInfo.goodsId,
                    goodsNum:1
                }
                var data = {
                    "customerId": this.customerId, // 客户Id
                    "operationType": "1",  // 操作类型, 1-添加、2-修改
                    goodsList:[
                        goods
                    ]
                }
                this.$API.searchgoods.addCar(data).then(data => {
                    toast.clear()
                    if (data && data.status == '200') {
                        this.$toast('添加购物车成功')
                        this.cardGoodsNum++
                        this.$store.commit('user/updatecarHasData',true)
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            },
            getMerInfo(){
                this.$router.push({
                    name:'packageMall/merhome',
                    query:{
                        merchantId:this.goodsInfo.merchantId,
                        merchantName:this.goodsInfo.merchantName
                    }
                })
            },
            buyNow(){
                var superAmt= parseFloat(this.goodsInfo.superAmt)|| 0
                if(superAmt<=0){
                    this.$toast("商品已售完")
                    return
                }
                var goods = JSON.parse(JSON.stringify(this.goodsInfo))
                goods['goodsNum'] = 1
                var goodsList = [goods]
                sessionStorage.goodsList = JSON.stringify(goodsList)
                this.$router.push({
                    name:'packageMall/orderfill',
                    query:{
                        isGoods:1
                    }
                })
            },
            getCardInfo() {
                this.$router.push({
                    name: 'packageMall/shopcar'
                })
            },
        }
    }
</script>

<style lang='less' scoped>
  .wrap {
    flex: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    padding-bottom: 10px;
    overflow: hidden;
    overflow-y: auto;
    // overflow-scrolling: touch;
    -webkit-overflow-scrolling: touch;
  }


  .bottom {
    box-sizing: border-box;
    /*padding: 4px;*/
    background: #fff;
    height: 48px;
  }

  .img-wrap {
    background: #fff;
    box-sizing: border-box;
    padding-top: 20px;
    text-align: center;
    position: relative;
  }

  .img-wrap:after {
    content: '';
    display: block;
    position: absolute;
    width: 100%;
    height: 32px;
    left: 0;
    bottom: -2px;
    background: #f0f0f0;
  }

  .goods-img {
    width: 100%;
    height: 100%;
    position: relative;
    z-index: 1;
  }

  .img-big {
    width: 200px;
    height: 150px;
    display: inline-block;
    border-radius: 10px;
    overflow: hidden;
    position: relative;
    z-index: 1;
  }

  .goods-info {
    /*min-height: 90px;*/
    box-sizing: border-box;
    background: #f0f0f0;
    padding: 18px 16px 6px 16px;
  }

  .money {
    font-size: 18px;
    color: #d31625;
  }

  .name {
    font-size: 15px;
    padding: 5px 0;
    padding-bottom: 10px;
    word-break: break-all;
    white-space: pre;
  }

  .last {
    text-align: right;
    font-size: 13px;
    color: #525252;
  }

  .bottom {
    display: flex;
    align-items: center;
    text-align: center;
  }

  .car-wrap {
    height: 100%;
    width: 55px;
    font-size: 20px;
    display: flex;
    align-items: center;
    text-align: center;
    justify-content: space-around;
    color: #000;
  }

  .car-wrap:active {
    background: #eaeaea;
  }

  .btn-wrap {
    flex: 1;
    align-items: center;
    padding: 6px 0;
  }

  .btn--reset {
    padding: 3px 0px;
    height: auto;
    border-radius: 4px;
    width: 80%;
    font-size: 14px;
  }

  .car--reset {
    width: 60px;
    flex: unset;
  }

  .car--reset:active {
    background: #eaeaea;
    color: #000;
  }
</style>
