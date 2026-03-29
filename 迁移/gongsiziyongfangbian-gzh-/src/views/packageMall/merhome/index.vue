<template>
  <layout title='职工餐厅'>
    <div class='wrap'>
      <div class='bg'></div>
      <!--       头部商户-->
      <div class='mer-wrap'>
        <mer-title :merInfo='merInfo'></mer-title>
      </div>
      <div class='mer-tabs--wrap'>
        <van-tabs class='mer-tabs'
                  :border='false'
                  :ellipsis='false'
                  color='#ec3e4c'
                  v-model="active"
                  @change='getMerList'
                  line-width='20'
                  >
          <van-tab
            v-for='item in typeList'
            :name="item.cateId"
            :key='item.cateId'
          >
            <div slot='title'
                 :class='{"tab-title":true,"active":active==item.cateId}'>
              {{item.cateName}}
            </div>
          </van-tab>
        </van-tabs>
      </div>
      <!--       底部商品列表-->
      <div class='goods-wrap'>
        <div class='goods-big'>
          <van-list
            :offset='100'
            v-model="loading"
            :finished="finished"
            finished-text="没有更多了"
            :error.sync="error"
            error-text="请求失败，点击重新加载"
            @load="getMerInfo"
          >
            <div class='goods-list-wrap'
                 v-for='item in dataList'
                 :key='item.goodsId'>
              <goods-item :goodsInfo='item'
              />
            </div>
          </van-list>
        </div>
      </div>
    </div>
  </layout>
</template>

<script>
    //商户首页
    import layout from '@/components/packageMall/layout'
    import goodsItem from '@/components/packageMall/goods-item'
    import merTitle from './components/mer-info'
    import {changeTitle} from '@/utils'
    import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
    export default {
        name: "index",
        data() {
            return {
                loading: true,
                finished: false,
                error: false,
                currentPage: 1,
                pageSize: 10,

                merId: '',//商户ID
                merInfo: {},
                active: '',//左侧激活的
                typeForAll: {
                    "cateId": "",
                    "cateName": "全部商品",
                },
                typeList: [],
                dataList: [],
                merchantName:''

            }
        },
        components: {
            layout, goodsItem, merTitle
        },
        computed: {
            customerId() {
                return this.$store.state.user.userInfo.customerId
            },
            orgId() {
                return this.$store.state.user.userInfo.schoolId
            }
        },
        mounted() {
            this.init()
        },
        methods: {
            init() {
                this.merId = this.$route.query.merchantId || ''
                this.cateId = this.$route.query.cateId || ''
                this.merchantName = this.$route.query.merchantName || ''
                this.active = this.cateId
                changeTitle(this.merchantName)
                this.getTypeList()
            },
            getTypeList() {
                const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...'
                });
                var data = {
                    orgId: this.orgId,
                    merchantId: this.merId,
                    customerId:this.$store.state.user.userInfo.customerId,
                    token:this.$store.state.user.token,
                }
                this.$API.merhome.getMerchantProduct(data).then(data => {
                    toast.clear()
                    if (data && data.status == '200') {
                        this.merInfo = data.data
                        this.typeList = data.data.goodscate
                        this.typeList.unshift(this.typeForAll)
                        setTimeout(()=>{
                            this.getMerInfo()
                        },100)
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
              /*  var localData = {
                    "merchantId": "1",  // 商户Id
                    "merchantName": "职工餐厅",  // 商户名称
                    "description": "餐厅666",  // 商户描述
                    "businessHours":"8:00 - 10:11",
                    "orderAdddress": "员工保障服务中心二楼",  // 商户地址
                    "telephone": "18396523014",  // 联系电话
                    "goodscate": [
                            {
                                "cateId": "001",   // 商品分类Id
                                "cateName": "热菜",  // 商品分类名称
                            },
                        {
                            "cateId": "002",   // 商品分类Id
                            "cateName": "凉菜",  // 商品分类名称
                        },
                        {
                            "cateId": "003",   // 商品分类Id
                            "cateName": "饮料",  // 商品分类名称
                        },
                        {
                            "cateId": "004",   // 商品分类Id
                            "cateName": "零食",  // 商品分类名称
                        }
                    ]
                }
                setTimeout(()=>{
                    this.merInfo =localData
                    this.typeList =localData.goodscate
                    this.typeList.unshift(this.typeForAll)
                },500)*/
            },
            getMerInfo() {
                this.loading = true
                var data = {
                    pageNo: this.currentPage,
                    pageSize: this.pageSize,
                    customerId:this.$store.state.user.userInfo.customerId,
                    orgId: this.orgId,
                    goodsName: '',
                    merchantId: this.merId,
                    cateId: this.cateId,
                    token:this.$store.state.user.token,
                }
                var currentPahe = this.currentPage
                var dataList =  this.dataList
                 this.rand = getUUID()
      var newParams = getEncryptData(data , this.rand)
                this.$API.searchgoods.getProductList(newParams).then(data => {
                    this.loading = false;
                    if (data && data.status == '200') {
                        this.currentPage++
                        if (data.data.length < this.pageSize) {
                            this.finished = true
                        }
                        if (currentPahe == 1) {
                            this.dataList = data.data
                        } else {
                            var newdataList = dataList.concat(data.data)
                            this.dataList=newdataList
                        }
                    } else {
                        this.loading = false
                        this.finished = false
                        this.error = true
                        this.$toast(data.message || '请求失败')
                    }
                })
              /*  var localData=[
                    {
                        "goodsId": "0001",   // 商品Id
                        "goodsName": "馒头",   //商品名称
                        "goodsDesc": "很好吃的馒头",  // 商品描述
                        "picUrl": "/opt/mall/goods/a.jpg", // 商品图片路径
                        "cateId": "001", //"分类Id"
                        "cateName": "主食",  // 分类名称
                        "merchantId": "1",  // 商户Id
                        "merchantName": "餐饮一部",  // 商户名称
                        "orderAddress": "员工保障服务中心二楼",  // 商户地址
                        "recName": "hz",  // 收货人
                        "recAddress": "江苏省南京市",  // 收货地址
                        "recTel": "13652489632",  // 收货电话号码
                        "pirce": 2.00,  // 商品价格
                        "amountTotal": 100,  // 该商品累计销售数量
                        "superAmt": 20,   // 该商品剩余库存，每日最大库存 - 单日销售数量
                        "mailFee": 2.00  // 邮费
                    }

                ]
                setTimeout(()=>{
                  this.dataList = localData
                },500)*/
            },

            //点击左侧列表
            getMerList(item) {
                var id = item || ''
                this.cateId = id
                this.active = id
                this.$router.replace({
                    name: 'packageMall/merhome',
                    query: {
                        merchantId: this.merId,
                        cateId: id
                    }
                })
                this.currentPage = 1
                this.loading = false
                this.finished = false
                this.error = false
                this.dataList = []
                this.getMerInfo()
            },

        }
    }
</script>

<style scoped lang='less'>
  .wrap {
    flex: 1;
    box-sizing: border-box;
    background: #fff;
    position: relative;
    padding-top: 10px;
    width: 100%;
    overflow: hidden;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  .mer-wrap {
    box-sizing: border-box;
    padding: 0 15px;
    position: relative;
    z-index: 1;
  }

  .bg {
    /*background: #c0302f;*/
    background: #db74e7;
    width: 100%;
    position: absolute;
    left: 0;
    top: 0;
    height: 85px;
  }

  .mer-tabs--wrap {
    width: 100%;
    box-sizing: border-box;
    padding: 0 15px;
  }
  // .mer-tabs{
  //  /* box-shadow: inset 0px 0px 5px  rgba(0,0,0,0.05),
  //   inset 0px 0px 5px -5px rgba(0,0,0,0.05);*/
  // }
  .mer-tabs /deep/ .van-tab {
    flex: none;
    padding: 0;
    /*margin-left: 16px;*/
    /*margin-right: 4px;*/
    padding-left: 10px;
    padding-right: 10px;
    /*line-height: unset;*/
    line-height: 21px;
    flex-shrink: 0;
  }

  .mer-tabs /deep/ .van-tabs__nav--line {
    padding-top: 18px;
    padding-bottom: 18px;
    background: transparent;
  }

  .mer-tabs /deep/ .van-tabs__line {
    bottom: 12px;
  }

  .mer-tabs /deep/ .van-tabs__wrap {
    height: auto;
    /*width: fit-content;*/
  }

  .tab-title {
    font-weight: bold;
    font-size: 16px;
    color: #20242a;
    white-space: nowrap;
  }

  .active {
    color: #ec3e4c;
  }

  .goods-wrap {
    padding: 0 15px;
  }

  .goods-big {
    padding: 15px 16px 0;
    border-radius: 5px;
    box-shadow: 0px -1px 3px rgba(0, 0, 0, 0.02),
      0px -3px 5px rgba(0, 0, 0, 0.02),
      0px -5px 8px rgba(0, 0, 0, 0.02);
    position: relative;
    z-index: 1;
  }

  .goods-list-wrap {
    margin-bottom: 15px;
  }
</style>
