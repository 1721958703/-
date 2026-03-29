<template>
  <div class='car-item-wrap'>
    <div class='car-item-check-wrap'>
      <div    class='title-check'>
        <div  class="check-wrap">
          <van-checkbox
            class='check--reset'
            checked-color='#f6182a'
            v-model="allCheck">
            <div class='mer-name'>
              {{data.merchantName}}
            </div>
          </van-checkbox>
        </div>
      </div>

      <transition-group tag='div'  :name='animationType' >
        <div class='goods-check' v-for='item in data.children' :key='item.goodsId'>
          <div class='check-wrap'>
            <van-checkbox
              class='check--reset'
              checked-color='#f6182a'
              v-model="item.checked"></van-checkbox>
          </div>
          <orderGoodsItem class='car-goods-item'
                        @click.native='checkGoods(item)'
                        :data='item'>
            <van-stepper
                          v-if='isEdit'
                         slot='goodsNum'
                         button-size='20px'
                         v-model="item.goodsNum"
                         :max="item.superAmt"
                         integer />
          </orderGoodsItem>
          <div v-if='isEdit' @click='delCarItem(item)' class='btn-del'>
            删除
          </div>
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script>
    import orderGoodsItem from '@/components/packageMall/order-goods-item'

    export default {
        name: "car-item",
        data(){
            return{
                animationType:''
            }
        },
        props:{
            data:{
                type:Object,
                default:()=>{
                    return{children:[]}
                }
            },
            isEdit:{
                type: Boolean,
                default:false
            }
        },
        components:{
            orderGoodsItem
        },
        computed:{
            allCheck:{
                get(){
                    var allCheck = true
                    this.data.children.forEach(item=>{
                        if(!item.checked){
                            allCheck=false
                        }
                    })
                    this.data.checked=allCheck
                    return allCheck
                },
                set(val){
                    this.data.children.forEach(item=>{
                        item.checked = val
                    })
                },
            }
        },
        mounted(){
            this.init()
        },
        methods:{
            init(){
                setTimeout(()=>{
                    this.animationType = 'del'
                },500)
            },
            delCarItem(item){
                this.$emit('delCarItem',item)
            },
            checkGoods(item){
                if(this.isEdit){
                    return
                }
                item.checked = !item.checked
            },
        }
    }
</script>

<style scoped>
  .car-item-wrap{
    margin-bottom: 16px;
  }
  .car-item-check-wrap{
    width: 100%;
    border-radius: 6px;
    box-sizing: border-box;
    padding: 16px 5px 1px 0px;
    background: #fff;
  }
  .goods-check{
    display: flex;
    margin-bottom: 10px;
  }
  .check-wrap{
    display: flex;
    align-items: center;
    padding: 0 0px 0 10px;
  }
  .check--reset{
    height: 100%;
    width: 100%;
  }
  .car-goods-item{
    flex: 1;
    padding: 0 10px;
  }
  .title-check{
    margin-bottom: 12px;
  }
  .mer-name{
    padding-left: 1px;
    font-size: 16px;
    color: #2e2a2a;
    font-weight: bold;
  }
  .btn-del{
    width: 50px;
    background: #b51b27;
    font-size: 13px;
    color: #fff;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: space-around;
  }


  .del-enter,
  .del-leave-to{
    opacity:0;
    transform: translateX(20px);
  }
  .del-enter-active,
  .del-leave-active{
    transition:all 0.25s linear;
  }
  .del-move{    /*下面的 .v-move和.v-leave-active 配合使用，能够实现列表后续的元素渐渐飘上来的效果*/
    transition:all 0.25s linear;
  }
  .del-leave-active{
    position:absolute;
    z-index: 1;
    width: 100%;
  }
</style>
