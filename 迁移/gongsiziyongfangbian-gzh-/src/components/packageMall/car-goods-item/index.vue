<template>
  <div class='goods-item-wrap'>
    <div class='item'>
      <div class='item-img-wrap'>
        <div class='item-img'>
          <imgLoad class='item-img' :src='data.picUrl'></imgLoad>
        </div>
      </div>
      <div class='item-right'>
        <div class='des-wrap'>
          <div class='title'>
            {{data.goodsName}}
          </div>
          <div class='des'>备注：{{data.goodsDesc}}</div>
        </div>
        <div class='money-wrap'>
          <div class='money'>
            &yen; <priceFormate :value='data.price'></priceFormate>
          </div>
          <div class='num'>
            <slot name='goodsNum'>
              x <span>{{data.goodsNum}}</span>
            </slot>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  import priceFormate from '../price-formate'
  import imgLoad from '../img-load'

  export default {
        name: "car-goods-item",
        data(){
            return{

            }
        },
        components:{priceFormate ,imgLoad},
        props:{
            data:{
                type:Object,
                default:()=>{
                    return{}
                }
            }
        }
    }
</script>

<style scoped lang='less'>
  .goods-item-wrap {
    position: relative;
  }


  .item {
    box-sizing: border-box;
    padding: 10px 10px;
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
    padding-left: 15px;
    padding-right: 5px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .title {
    font-size: 14px;
  }

  .des-wrap {
    flex: 1;
  }
  .des {
    font-size: 12px;
    color: #656565;
    padding: 2px 0;
   /* display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;*/
  }

  .money-wrap {
    display: flex;
    align-items: center;
    min-height: 20px;
    flex-wrap: wrap;
  }
  .num{
    font-size: 13px;
    white-space: nowrap;
  }
  .money {
    flex: 1;
    font-size: 14px;
    max-width: 120px;
    /*color: #67a4ea;*/
  }

  .icon-shop {
    font-size: 14px;
    padding: 5px;
    border-radius: 50%;
    background: #d6d6d6;
    color: #67a4ea;
  }

  .icon-shop:active {
    background: #b4b4b4;
  }


</style>
