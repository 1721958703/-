<template>
  <layout :title='searchVal'>
    <div class='r-search-wrap'>
      <van-list
        v-model="loading"
        :offset='100'
        :finished="finished"
        finished-text="没有更多了"
        :error.sync="error"
        error-text="请求失败，点击重新加载"
        @load="getDataList"
      >
        <div>
          <goods-item
            style='margin-top: 15px'
            v-for='item in dataList'
            :key='item.goodsId'
            :goodsInfo='item'
          />
        </div>
      </van-list>
    </div>
  </layout>
</template>

<script>
    import layout from '@/components/packageMall/layout'
    import goodsItem from  '@/components/packageMall/goods-item'
    import {changeTitle} from '@/utils'
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
    export default {
        name: "idnex",
        data() {
            return {
                loading: true,
                finished: false,
                error: false,
                searchVal: '',
                cateId: '',

                dataList: [],
                currentPage: 1,
                pageSize: 100,
            }
        },
        computed:{
            orgId(){
                return this.$store.state.user.userInfo.schoolId
            }
        },
        components: {
            layout, goodsItem
        },
        mounted() {
            this.init()
        },
        methods: {
            init() {
                this.searchVal = this.$route.query.value || ''
                this.cateId = this.$route.query.cateId || ''
                changeTitle(this.searchVal)
                this.getDataList()
            },
            getDataList() {
                this.loading=true
                var data = {
                    orgId:this.orgId,
                    goodsName: this.searchVal,
                    merchantId:'',
                    cateId:'',
                    pageSize:this.pageSize,
                    pageNo:this.currentPage,
                    customerId:this.$store.state.user.userInfo.customerId
                }
                this.rand = getUUID()
      var newParams = getEncryptData(data , this.rand)
                this.$API.searchgoods.getProductList(newParams).then(data => {
                    this.loading = false;
                    if (data && data.status == '200') {
                        this.currentPage++
                        if (data.data.length < this.pageSize) {
                            this.finished=true
                        }
                        this.dataList=this.dataList.concat(data.data)
                    } else {
                        this.error=true
                        this.loading = false
                        this.$toast(data.message || '请求失败')
                    }
                })
                /*var localData = [
                    {
                        "goodsId": "000111",   // 商品Id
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
                    },
                    {
                        "goodsId": "00332",   // 商品Id
                        "goodsName": "馒头22",   //商品名称
                        "goodsDesc": "很好吃的馒头222",  // 商品描述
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
                },200)*/

            }
        }
    }
</script>

<style scoped lang='less'>
  .r-search-wrap {
    flex: 1;
    background: #fff;
    overflow: hidden;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    padding: 0 15px;
    .item-wrap {
      position: relative;
    }
  }
</style>
