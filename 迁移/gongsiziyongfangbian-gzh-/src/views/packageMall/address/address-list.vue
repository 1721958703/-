<template>
  <layout title='收货地址'>
    <div class='wrap'>
      <div v-if='list.length==0&&!loading'  class='no-data'>暂无数据</div>
      <div  v-else  class="van-radio-group" >
        <add-item
          v-for='item in list'
          :data='item'
          :key='item.adddressId'
          @edit='edit'
          @select='select'
        />
      </div>
      <van-button @click='addAddress()' block class='btn--reset' type="danger">
        新建收货地址
      </van-button>
    </div>
  </layout>
</template>

<script>
    import layout from '@/components/packageMall/layout'
    import addItem from './components/add-item'
    import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
    export default {
        name: "address-list",
        data() {
            return {
                chosenAddressId: '',
                list: [
                  /*  {
                        "adddressId": 1,  // 地址id
                        "revName": "hz",   // 收货人姓名
                        "recAdddress":  "江苏省南京市",  // 收货地址
                        "recTel": "12359433156",  // 收货电话
                        "defaultFlag": 0,  // 默认地址： 0：是；1：否
                    }*/

                ],
                loading:false,
            }
        },
        computed:{
            customerId(){
                return this.$store.state.user.userInfo.customerId
            },
            orgId(){
                return this.$store.state.user.userInfo.orgId
            },
        },
        components: {
            layout,addItem
        },
        mounted() {
            this.init()
        },
        methods: {
            init(){
                this.loading = true
                const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...',
                });
                var data = {
                    orgId:this.orgId,
                    customerId:this.customerId,
                }
                this.rand = getUUID()
      var newParams = getEncryptData(data , this.rand)
                this.$API.address.getAddList(newParams).then((data) => {
                    this.loading = false
                    toast.clear()
                    if (data && data.status == '200') {
                        this.list = data.data
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            },

            addAddress() {
                // console.log('add');
                this.$router.push({
                    name:'packageMall/addedit',
                    query:{
                        id:''
                    }
                })
            },
            check() {
                console.log(1);
            },
            edit(add){
                this.$router.push({
                    name:'packageMall/addedit',
                    query:{
                        ...add,
                        len:this.list.length || 0
                    }
                })
            },
            select(add){
                var isSelect = this.$route.query.isSelect
                // console.log(add);
                if(isSelect){
                    this.$store.commit('user/updateAddInfo',add)
                    this.$store.commit('user/updateuseAdd',true)
                    this.$router.go(-1)
                }else{
                    console.log('just click');
                }
            }
        }
    }
</script>

<style scoped>
  .wrap{
    flex: 1;
  }
  .van-address-list__add {
    display: none;
  }
  .no-data{
    text-align: center;
    padding: 30px 0;
    color: #666;
  }
  .btn--reset {
    width: 75%;
    margin: 0 auto;
    margin-bottom: 13px;
    height: 38px;
    line-height: 36px;
    max-width: 320px;
    margin-top: 30px;
  }
</style>
