<template>
  <!--       头部商户-->
  <div class='mer-info-wrap'>
    <div class='mer-title'>
      <span class='mer-name'>{{merInfo.merchantName}}</span>
      <span class='mer-time'>
        预订时间：{{merInfo.availableTimeOne}}
        <span v-if='merInfo.availableTimeTwo'>/ {{merInfo.availableTimeTwo}}</span>
      </span>
    </div>
    <div class='mer-top'>
      <div class='img-left'>
        <imgLoad v-if='!merInfo.picUrl' :src="merInfo.picUrl"></imgLoad>
        <div style='width: 100%;height: 100%'  v-else>
          <imgLoad :src="merInfo.picUrl"></imgLoad>
        </div>
      </div>
      <div class='info-right'>
      {{merInfo.description}}
      </div>
    </div>
    <div class='mer-add'>
      地址：{{merInfo.orderAddress}}
    </div>
    <div class='mer-phone'>
      电话：{{merInfo.telephone}}
      <a class='phone-icon' :href="`tel:${merInfo.telephone}`">
        <van-icon name="phone"/>
      </a>
    </div>
  </div>

</template>

<script>
    import imgLoad from '@/components/packageMall/img-load'
    export default {
        name: "mer-info",
        props:{
            merInfo:{
                type:Object,
                default:()=>{
                    return{}
                }
            }
        },
        components:{
            imgLoad
        }
    }
</script>

<style scoped>
  .mer-info-wrap{
    box-sizing: border-box;
    padding: 14px 16px 15px;
    background: #fff;
    border-radius: 5px;
    box-shadow: 0 0px 2px rgba(0,0,0,0.02),
    0 3px 5px rgba(0,0,0,0.02),
    0 5px 8px rgba(0,0,0,0.02);
  }
  .mer-title{
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 12px;
    /*display: flex;*/
    /*justify-content: space-between;*/
    /*align-items: flex-end;*/
  }
  .mer-name{
    flex: 1;
    display: inline-block;
    box-sizing: border-box;
    padding-right: 4px;
  }
  .mer-time{
    font-size: 12px;
    color: #91959a;
    font-weight: normal;
    display: block;
    line-height: 1;
    margin-top: 7px;
  }
  .mer-top{
    box-sizing: border-box;
    display: flex;
  }
  .swi-img {
    width: 100%;
    height: 100%;
  }
  .img-left{
    width: 110px;
    height: 80px;
    border-radius: 8px;
    overflow: hidden;
  }
  .info-right{
    flex: 1;
    padding-top: 4px;
    box-sizing: border-box;
    padding-left: 12px;
    font-size: 12px;
    color: #5b6066;
    line-height: 19px;
  }
  .mer-add{
    font-size: 12px;
    color: #91959a;
    margin-top: 10px;
  }
  .mer-phone{
    font-size: 12px;
    color: #91959a;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }
  .phone-icon{
    color: #5a6067;
    font-size: 20px;
  }
  .top-wrap{
    font-size: 12px;

  }
  .info-fonts{
    display: -webkit-box;
    max-height: 48px;
    font-weight: 500;
    line-height: 16px;
    word-break: break-all;
  }
  .phone-wrap{
    margin-top: 5px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .add{
    margin-top: 5px;
  }
  .phone-num{
    flex: 1;
    display: inline-block;
    font-size: 12px;
  }
  .phone-tel{
    color: #000;
    display: inline-block;
    padding: 2px 4px;
    position: relative;
    top: 2px;
  }
  .phone-tel:active{
    background: #eaeaea;
  }
</style>
