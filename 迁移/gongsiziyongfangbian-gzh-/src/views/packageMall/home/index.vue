<template>
  <div class='r-home-wrap'>
    <layout>
      <div style='width: 100%' slot='navbar'>
        <SearchBar/>
      </div>
      <div class='main-wrap'>
        <!--      轮播-->
        <SwiperItem :images='images'/>
        <!--      分类-->
        <TypeItem @typeClick='getTypeData' :cateList='cateList'/>
        <div class='hone-line'></div>
        <!--    商户列表-->
        <div class='mer-wrap'>
          <merItem v-for='item in cateList'
                   :ref='item.commercialId'
                   :key='item.commercialId'
                   @getMerInfo='getMerInfo'
                   :merList='item'></merItem>

        </div>
      </div>
    </layout>

  </div>
</template>
<script>
    import layout from '@/components/packageMall/layout'
    import merItem from './mer-item'
    import { resetDomIntoView} from '@/utils'
    import SearchBar from "./SearchBar";
    import SwiperItem from "./SwiperItem";
    import TypeItem from "./TypeItem";
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
    export default {
        name: "packageMallHome",
        data() {
            return {
                colors: [
                    '#fd6844',
                    '#bb63e6',
                    '#0f92f0',
                    '#ff4539'
                ],
                img1: require('@/assets/packageMall/type-1.png'),
                img2: require('@/assets/packageMall/type-2.png'),
                img3: require('@/assets/packageMall/type-3.png'),
                img4: require('@/assets/packageMall/type-4.png'),

                value: '',
                images: [],
                "cateList": [],

                visibilityChangeEvent:'',
                onVisibilityChange:''
            }
        },
        components: {
            layout, merItem, SearchBar, SwiperItem, TypeItem
        },
        computed: {
            customerId() {
                return this.$store.state.user.userInfo.customerId
            },
            orgId() {
                return this.$store.state.user.userInfo.schoolId
            }
        },
    //   mounted() {
    //         // var _this=this
    //         // window.initHomeData=function () {
    //         //     _this.getSwiperList()
    //         //     _this.getMerList()
    //         // }
    //     },
        activated() {
            // this.init()
            this.getSwiperList()
            this.getMerList()
        },
        deactivated(){
            // document.removeEventListener(this.visibilityChangeEvent,this.onVisibilityChange)
        },
        methods: {
            init(){
                // console.log("token",this.$store.state.user.token)
                var _this=this
                var hiddenProperty = 'hidden' in document ? 'hidden' :
                    'webkitHidden' in document ? 'webkitHidden' :
                        'mozHidden' in document ? 'mozHidden' :
                            null;
                var visibilityChangeEvent = hiddenProperty.replace(/hidden/i, 'visibilitychange');
                this.visibilityChangeEvent = visibilityChangeEvent
                this.onVisibilityChange = function(){
                    if (!document[hiddenProperty]) {
                        // console.log('页面非激活');
                    }else{
                       setTimeout(()=>{
                           _this.getSwiperList()
                           _this.getMerList()
                       },300)
                    }
                }
                document.addEventListener(visibilityChangeEvent, _this.onVisibilityChange);
            },
            //获取轮播图
            getSwiperList() {
                /* const toast = this.$toast.loading({
                     duration: 0,
                     loadingType: 'spinner',
                     message: '加载中...'
                 });*/
                var data = {
                    orgId: this.orgId,
                    customerId:this.$store.state.user.userInfo.customerId
                }
                 var rand = getUUID()
                 var newParams = getEncryptData(data, rand)
                this.$API.home.slideshow(newParams).then(data => {
                    // toast.clear()
                    if (data && data.status == '200') {
                        var resData = getSimpDecryptData(data.data)
                        this.images = resData
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            },
            //获取商户 分类信息
            getMerList() {
               /* const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...'
                });*/
                var data = {
                    orgId: this.orgId,
                    customerId:this.$store.state.user.userInfo.customerId
                }
                var rand = getUUID()
                var newParams = getEncryptData(data, rand)
                this.$API.home.mainProductQuery(newParams).then(data => {
                    // toast.clear()
                    if (data && data.status == '200') {
                        var resData = getSimpDecryptData(data.data)
                        resData.forEach((item, index) => {
                            item.color = this.colors[index]
                            var imgIcon = 'img' + (index + 1)
                            item.icon = this[imgIcon]
                        })
                        this.cateList = resData
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
              /*  var localData = [
                    {
                        "commercialId": "0001",   // 业态ID
                        "commercialName": "餐饮", // 业态名称
                        "merchantList": [
                            {
                                "merchantId": "1",   // 商户Id
                                "merchantName": "餐饮一部",  // 商户名称
                                "address": "西飞小餐厅",  // 商户地址
                                "tel": "16398523641",  // 商户电话
                                "totalAmt": 1899,   // 商户累计销售单数
                                "picPath": "",
                                "businessHours": "8:00 - 10:00",
                                "desc": "这是个很好吃的食堂"
                            },
                            {
                                "merchantId": "2",   // 商户Id
                                "merchantName": "餐饮二部",  // 商户名称
                                "address": "餐厅地址",  // 商户地址
                                "tel": "16398523641",  // 商户电话
                                "totalAmt": 1899,   // 商户累计销售单数
                                "picPath": "/opt/mall/goods/a.jpg",
                                "businessHours": "8:00 - 10:00",
                                "desc": "这是个很好吃的食堂"
                            }
                        ]
                    },
                    {
                        "commercialId": "0002",   // 业态ID
                        "commercialName": "饮食", // 业态名称
                        "merchantList": [
                            {
                                "merchantId": "3",   // 商户Id
                                "merchantName": "餐饮一部",  // 商户名称
                                "address": "地址",  // 商户地址
                                "tel": "16398523641",  // 商户电话
                                "totalAmt": 1899,   // 商户累计销售单数
                                "picPath": "/opt/mall/goods/a.jpg",
                                "businessHours": "8:00 - 10:00",
                                "desc": "这是个11111"
                            },
                            {
                                "merchantId": "4",   // 商户Id
                                "merchantName": "餐饮二部",  // 商户名称
                                "address": "餐厅地址",  // 商户地址
                                "tel": "16398523641",  // 商户电话
                                "totalAmt": 1899,   // 商户累计销售单数
                                "picPath": "/opt/mall/goods/a.jpg",
                                "businessHours": "8:00 - 10:00",
                                "desc": "这是个很好吃的食堂"
                            }
                        ]
                    }
                ]
                setTimeout(() => {
                    localData.forEach((item, index) => {
                        item.color = this.colors[index]
                        var imgIcon = 'img' + (index + 1)
                        item.icon = this[imgIcon]
                    })
                    this.cateList = localData
                }, 1000)*/
            },
            goshop() {
                // var obj = {
                //     name: 'shopcar',
                //     type: 1
                // }
                // redirectUrl(this, obj)
                  this.$router.push({
                      name: 'packageMall/shopcar',
                  })
            },
            clearSerch() {
                this.value = ''
            },

            getOrderList() {
                // var obj = {
                //     name: 'orderlist',
                // }
                // redirectUrl(this, obj)
                 this.$router.push({
                     name:'packageMall/orderlist'
                 })
            },
            addressList() {
                // var obj = {
                //     name: 'addresslist',
                // }
                // redirectUrl(this, obj)
                this.$router.push({
                    name:'packageMall/addresslist'
                })
            },
            //点击分类
            getTypeData(item) {
                var cateId = item.commercialId
                try {
                    var ref = this.$refs[cateId]
                    var node = ref[0].$el
                    resetDomIntoView(node, 100)
                } catch (e) {
                }
            },
            getMerInfo(merItem) {
                // var obj = {
                //     name: 'packageMall/merhome',
                //     query: {
                //         merchantId: merItem.merchantId,
                //         merchantName:merItem.merchantName
                //     },
                // }
                // redirectUrl(this, obj)
                this.$router.push({
                  name:'packageMall/merhome',
                  query:{
                       merchantId: merItem.merchantId,
                        merchantName:merItem.merchantName
                  }
                 })
            }
        }
    }
</script>

<style scoped lang='less'>
  /*主题红色  #D31625 */
  .r-home-wrap {
    height: 100%;
    background: #fff;

    .main-wrap {
      flex: 1;
      height: 100%;
      overflow: hidden;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;

    }

    .swi-img {
      width: 100%;
      height: 100%;
    }


  }

  .right-wrap {
    display: flex;
    align-items: center;
    margin-left: 3px;

    .shop-wrap {
      box-sizing: border-box;
      margin-right: 5px;
    }

  }

  .shop {
    position: revert;
  }

  .icon-font-size {
    font-size: 22px;
    padding: 2px;
    background: #c51523;
    border-radius: 2px;
  }

  .icon-font-size:active {
    background: #ae131f;
  }


  /*分类*/

  .type-wrap {
    display: flex;
    justify-content: space-around;
    flex-wrap: wrap;
    background: #fff;
    padding-bottom: 10px;

    .type-item {
      width: 25%;
      display: flex;
      align-items: center;
      justify-content: space-around;
    }

    .item--font {
      text-align: center;
      background: #eaeaea;
      font-size: 13px;
      padding: 5px 12px;
      border-radius: 3px;
      margin-top: 10px;
      max-width: 80%;
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;
      min-width: 39px;
    }

    .item--font:active {
      background: #dbdbdb;
    }
  }

  .mer-wrap {
    /*padding-top: 10px;*/
    background: #fff;
    padding-bottom: 10px;
  }

  .hone-line {
    height: 10px;
    background: #f4f9fc;
  }
</style>
