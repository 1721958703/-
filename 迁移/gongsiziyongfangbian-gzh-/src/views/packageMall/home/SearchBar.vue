<template>
    <div class='search-bar-wrap'>
      <div class='icon-location--wrap'  @click='addressList()'>
        <img class='icon-location'  :src="locationImg" alt="">
      </div>
      <div class='search-bar-input-wrap'>
        <div class='search-bar-icon'>
          <img  @click='search()' class='icon-search' :src="searchImg" alt="">
        </div>
        <div class='search-wrap'>
          <input type="text"
                 v-model.trim='value'
                 placeholder='请输入商品名称'
                 class='search-bar-input'>
        </div>
         <div v-if='value!=""' @click='search' class='search-btn'>搜索</div>
      </div>
      <div class='icon-order--wrap'>
        <img class='icon-right' @click='getOrderList()'  :src="orderImg" alt="">
      </div>
      <div class='icon-car--wrap'  @click='goshop()'>
        <img class='icon-right'  :src="carImg" alt="">
      </div>
    </div>
</template>

<script>
    import {resetDomIntoView} from '@/utils'
    export default {
        name: "SearchBar",
        data(){
            return{
                locationImg:require('@/assets/packageMall/icon-location.png'),
                searchImg:require('@/assets/packageMall/icon-search.png'),
                orderImg:require('@/assets/packageMall/icon-order.png'),
                carImg:require('@/assets/packageMall/icon-car.png'),

                value:'',
            }
        },
        methods:{
            goshop() {
                // var obj = {
                //     name: 'shopcar',
                //     type: 1
                // }
                // redirectUrl(this, obj)
                  this.$router.push({
                      name: 'packageMall/shopcar'
                  })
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
            search() {
                if (this.value=='') {
                    this.$toast('请输入商品名称')
                    return
                }
                // var obj = {
                //     name: 'searchgoods',
                //     query: {
                //         value: this.value
                //     },
                // }
                // redirectUrl(this, obj)
                this.$router.push({
                    name: 'packageMall/searchgoods',
                    query: {
                        value: this.value
                    }
                })
            },
        }
    }
</script>

<style scoped>
.search-bar-wrap{
  width: 100%;
  height: 44px;
  box-sizing: border-box;
  /*padding: 0 15px;*/
  background: #db74e7;
  display: flex;
  align-items: center;
}
.icon-location--wrap{
  display: flex;
  align-items: center;
  padding: 5px 15px;
}
  .icon-location{
    width: 15px;
    height: 19px;
  }

  .search-bar-input-wrap{
    background: #fff;
    flex: 1;
    height: 30px;
    border-radius: 15px;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    display: flex;
    box-sizing: border-box;
    padding-right: 10px;

  }
  .search-bar-icon{
    margin:  0 5px;
    display: flex;
    align-items: center;
  }
  .icon-search{
    width: 14px;
    height: 14px;
    margin: 0 7px;
    border-radius: 4px;
  }
  .search-wrap{
    flex: 1;
  }
  .search-bar-input{
    border: none;
    outline: none;
    display: block;
    font-size: 13px;
    width: 100%;
  }
.search-bar-input::-webkit-input-placeholder {
  font-size: 12px;
  color: #91959a;
}
.icon-car--wrap{
  padding:5px 16px 5px 6px;
  display: flex;
  align-items: center;
}
.icon-order--wrap{
  padding:7px 9px 5px  15px;
  display: flex;
  align-items: center;
}
  .icon-right{
    width: 16px;
    height: 17px;
    /*margin-left: 15px;*/
  }
   .search-btn{
    font-size: 12px;
    height: 100%;
    color: #666;
    line-height: 30px;
    /* padding-right: 10px; */
  } 
</style>
