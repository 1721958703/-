<template>
  <div class='goods-item--component '  @click='getGoodsInfo()'>
      <div class='item'>
        <div class='item-img-wrap'>
          <div class='item-img'>
            <imgLoad :src='goodsInfo.picUrl'></imgLoad>
          </div>
        </div>
        <div class='item-right'>
          <div class='des-wrap'>
            <div class='title'>
<!--              酸菜鱼-->
              {{goodsInfo.goodsName}}
            </div>
            <div class='sale-wrap'>
              <div class='des'>
                售出：{{goodsInfo.amountTotal}}
              </div>
              <div class='des'>
                剩余：{{goodsInfo.superAmt}}
              </div>
            </div>
          </div>
            <div class='money'>
<!--              {{goodsInfo.pirce}}-->
              &yen;<priceFormate :value='goodsInfo.price'></priceFormate>
            </div>
        </div>
        <div class='item-img-buy'>
          <img @click.stop='addCar()' class='img-car-add' :src='addCarImg'  alt="">
        </div>
      </div>
  </div>
</template>

<script>
    import priceFormate from '../price-formate'
    import imgLoad from '../img-load'

    export default {
        name: "index",
        data() {
            return {
                addCarImg:require('@/assets/packageMall/car-add.png'),
                cardGoodsNum:0,
            }
        },
        components:{
            priceFormate,imgLoad
        },
        props: {
            goodsInfo: {
                type: Object,
                default: () => {
                    return {}
                }
            }
        },
        computed:{
            customerId(){
                return this.$store.state.user.userInfo.customerId
            },
        },
        mounted(){

        },
        methods: {
            addCar() {
                var superAmt = parseFloat(this.goodsInfo.superAmt)||0
                var cardGoodsNum = this.cardGoodsNum //此时已添加的数量
                if(superAmt<=0){
                    this.$toast("商品已售完")
                    return
                }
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
                        this.$store.commit('user/updatecarHasData',true)
                        this.cardGoodsNum++
                        this.$toast('添加购物车成功')
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            },
            getGoodsInfo(){
                var goods = JSON.stringify(this.goodsInfo)
                sessionStorage.goodsInfo = goods
                this.$router.push({
                    name:'packageMall/goodsinfo',
                    query:{
                      goodsId:this.goodsInfo.goodsId,
                      goodsName:  this.goodsInfo.goodsName,
                    }
                })
            }
        }
    }
</script>

<style scoped lang='less'>
  .goods-item--component{
     position: relative;
    .item {
      box-sizing: border-box;
      display: flex;
      position: relative;
    }
    .item-img-wrap{
      display: flex;
      align-items: center;
    }
    .item-img {
      width: 110px;
      height: 80px;
      border-radius: 8px;
      overflow: hidden;
    }
    .swi-img {
      width: 100%;
      height: 100%;
    }

    .item-right {
      flex: 1;
      box-sizing: border-box;
      padding-left: 20px;
      padding-top: 4px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .title {
      font-size: 15px;
      font-weight: bold;
      color: #20242a;
      min-height: 25px;
    }

    .des-wrap {
      flex: 1;
    }
    .sale-wrap{
      font-size: 12px;
      color: #91959a;
    }
    .des {
      white-space: nowrap;
      display: inline-block;
      margin-right: 10px;
    }
    .money {
      color: #ec3e4c;
      font-size: 16px;
      font-weight: bold;
    }

    .item-img-buy{
      padding-right: 9px;
      display: flex;
      align-items: center;
    }
    .img-car-add{
      width: 22px;
      height: 22px;
    }
  }
</style>
