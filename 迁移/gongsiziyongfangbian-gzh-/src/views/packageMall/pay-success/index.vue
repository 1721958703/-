<template>
  <layout title='订单支付'>
     <div class='wrap'>
       <img class='img' :src="successImg" alt="">
       <div class='fonts'>订单支付成功</div>
       <div class='money-wrap'>
         <priceFormate class='money' :value='money'></priceFormate> 元
       </div>
       <div class='btn-wrap'>
          <van-button class='btn--reset' @click='goBackHomeHand()' type="danger">完成</van-button>
          <van-button @click='goOrderList()' class='btn--reset'   plain hairline>
            查看订单详情
          </van-button>
       </div>
     </div>
  </layout>
</template>

<script>
    import layout from '@/components/packageMall/layout'
    import priceFormate from '@/components/packageMall/price-formate'

    export default {
        name: "index",
        data(){
            return{
               orderId:'',
                money:'',
                successImg:require('@/assets/packageMall/success.png')
            }
        },
        components:{
            layout,priceFormate
        },
        mounted(){
          this.init()
        },
        methods:{
          init(){
              this.orderId = this.$route.query.orderId || ''
              this.money = this.$route.query.money || 0
          },
            goOrderList(){
                this.$router.replace({
                    name:'packageMall/orderdetail',
                    query:{
                        orderId:this.orderId
                    },
                })
             /* if(this.isOrderDetail){
                  this.$router.go(-1)
              }else{
                  this.$router.replace({
                      name:'orderlist'
                  })
              }*/
            },
            goBackHomeHand(){
              //返回首页
              // goBackHome(this)
              this.$router.go(-1)
              // this.$router.replace({
              //       name:'packageMall/home',
              // })
            },
        },

    }
</script>

<style scoped>
  .wrap{
    flex: 1;
  }
  .img{
    display: block;
    margin: 50px auto 0;
    width: 80px;
  }
  .fonts{
    text-align: center;
    font-size: 14px;
    color: #1989fa;
    margin-top: 10px;
  }
  .money-wrap{
    text-align: center;
    font-size: 12px;
  }
  .money{
    font-weight: bold;
    font-size: 18px;
  }
  .btn-wrap{
    margin-top: 70px;
    text-align: center;
  }
  .btn--reset{
    width: 75%;
    margin: 0 auto;
    margin-bottom: 13px;
    height: 38px;
    line-height: 36px;
  }
</style>
