<template>
  <div class='order-goods-item-wrap'>
    <div class='img-wrap'>
      <imgLoad class='img-wrap' :src="data.picUrl"></imgLoad>
    </div>
    <div class='info-right'>
      <div class='goods-name'>
       {{data.goodsName}}
      </div>
      <div class='money-wrap'>
        &yen; <price-formate :value='data.price' />
      </div>
      <div class='goods-num'>
        <slot name='goodsNum'>x {{data.goodsNum}}</slot>
      </div>
    </div>
  </div>
</template>

<script>
    import priceFormate from '../price-formate'
    import imgLoad from '../img-load'

    export default {
        name: "index",
        props:{
            data:{
                type:Object,
                default:()=>{
                    return {}
                }
            }
        },
        components:{
            priceFormate,imgLoad
        }
    }
</script>

<style scoped>
.order-goods-item-wrap{
  display: flex;
}
  .img-wrap{
    /*width: 60px;*/
    /*height: 60px;*/
    /*border-radius: 4px;*/
    width: 110px;
    height: 80px;
    border-radius: 8px;
    overflow: hidden;
  }
  .img{
    width: 100%;
    height: 100%;
  }
  .info-right{
    flex: 1;
    box-sizing: border-box;
    padding-left: 18px;
    padding-top: 2px;
  }
  .goods-name{
    font-size: 14px;
    color: #20242a;
  }
  .money-wrap{
    font-size: 16px;
    color: #20242a;
    text-align: right;
    padding: 6px 0;
  }
  .goods-num{
    font-size: 13px;
    color: #91959a;
  }
</style>
