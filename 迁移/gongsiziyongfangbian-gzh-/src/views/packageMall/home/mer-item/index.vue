<template>
  <div class='mer-item--wrap'>
    <div class='title'>
      <div class='mer-line' :style="{backgroundColor:merList.color}"></div>
      {{merList.commercialName}}
    </div>
    <div class='item' v-for='(item , index) in merList.merchantList' :key='index'>
      <!--        图片-->
      <div class='img-wrap' @click='getMerInfo(item)'>
        <div class='img-big'>
            <imgLoad style='border-radius: 8px;overflow: hidden;display: block;' :src='item.picPath'/>
        </div>
      </div>
      <!--        右侧数据-->
      <div class='right-wrap'>
        <div class='info' @click='getMerInfo(item)'>
          <div class='top'>
            <div class='mer-name'>
              <!--              餐饮一部-->
              {{item.merchantName}}
            </div>
            <div class='order-number'>
              已售：{{item.totalAmt}}单
            </div>
          </div>
          <div class='add'>
            <!--            地址：达瓦大12312我去二群-->
            地址：{{item.address}}
          </div>
        </div>
        <div class='phone'>
          <div class='phone-num-wrap'>
            <span class='phone-title'>电话：</span>
            <span class='phone-num'>
              {{item.tel}}
            </span>
          </div>
          <div>
            <a class='phone-icon' :href="`tel:${item.tel}`">
              <van-icon name="phone"/>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
    import imgLoad from '@/components/packageMall/img-load'
    export default {
        name: "packageMallIndex",
        data() {
            return {}
        },
        props: {
            merList: {
                type: Object,
                default: () => {
                    return {}
                }
            }
        },
        components:{
            imgLoad
        },
        methods: {
            getMerInfo(item) {
                this.$emit('getMerInfo', item)
            },
        }
    }
</script>

<style lang='less' scoped>
  .mer-item--wrap {
    box-sizing: border-box;
    box-sizing: border-box;
    padding: 18px 15px;
    padding-top: 14px;
    padding-bottom: 6px;
  }

  .title {
    box-sizing: border-box;
    font-size: 18px;
    color: #20242a;
    display: flex;
    align-items: center;
  }

  .mer-line {
    display: inline-block;
    width: 5px;
    height: 16px;
    margin-right: 8px;
  }

  .item {
    display: flex;
    box-sizing: border-box;
    position: relative;
    margin-top: 15px;
  }

  .info {
    box-sizing: border-box;
  }

  .info:active {
    background: #eaeaea;
  }

  .img-wrap {
    display: flex;
    box-sizing: border-box;
    align-items: center;
  }

  .img-big {
    width: 120px;
    height: 90px;
    border-radius: 8px;
    overflow: hidden;
  }

  .swi-img {
    width: 100%;
    height: 100%;
    border-radius: 8px;
    overflow: hidden;
  }

  .right-wrap {
    flex: 1;
    box-sizing: border-box;
    padding-top: 8px;
    padding-left: 15px;
  }

  .top {
    display: flex;
    min-height: 30px;
    box-sizing: border-box;
    padding-bottom: 3px;
  }

  .mer-name {
    flex: 1;
    font-size: 16px;
    color: #20242a;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
  }

  .order-number {
    min-width: 60px;
    font-size: 12px;
    color: #91959a;
    text-align: right;
    margin-left: 5px;
  }

  .add {
    color: #5b6066;
    min-height: 25px;
    overflow: hidden;
    font-size: 13px;
    display: -webkit-box;
    text-overflow: ellipsis;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    box-sizing: border-box;
    margin-bottom: 3px;
  }

  .phone {
    box-sizing: border-box;
    display: flex;
    height: 21px;
    align-items: center;
  }

  .phone-num-wrap {
    flex: 1;
    align-items: center;
    font-size: 13px;
    color: #5b6066;
  }

  .phone-title {
    font-size: 12px;
    color: #5d5d5d;
  }


  .phone-icon {
    position: relative;
    top: 2px;
    padding: 2px 0px;
    padding-right: 8px;
    color: #5a6067;
    font-size: 20px;
  }

  .phone-icon:active {
    background: #eaeaea;
  }
</style>
