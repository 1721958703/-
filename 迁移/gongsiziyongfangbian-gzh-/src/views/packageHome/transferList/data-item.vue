<template>
   <div class='item-wrap'>
        <div v-if='data.sign' class='item-title'>
          {{data.tranmonth}}月
        </div>
      <div  class='item-big van-hairline--bottom' @click='getInfo'>
        <div class='item-left'>
        <img  class='home-img' v-if='data.trAmount<0' :src="img1" alt="" />
         <img   class='home-img' v-else :src="img2" alt="" />
          <div class='home-time-wrap'>
            <div class='home-time-top'>
              {{data.newYear}} {{data.newTRDATE}}
            </div>
            <div>
              {{data.newTimes}}
            </div>
          </div>
        </div>
        <div class='item-mid'>
          {{data.newTrtype}}
        </div>
        <div class='itme-right'>
          <price-formate-type  :data='data.trAmount' />
        </div>
      </div>
    </div>
</template>

<script>
import priceFormateType from '@/components/price-formate-type'
export default {
    data(){
        return{
             img1:require('@/assets/packageHome/shouru.png'),
             img2: require('@/assets/packageHome/zhichu.png')
        }
    },
    props:{
        data: {
         type: Object,
         default:()=>{
             return {}
         }
     }
    },
    components:{priceFormateType},
    mounted(){

    },
    methods:{
         getInfo() {
            var item = JSON.stringify(this.data)
            this.$router.push({
              name:'packageHome/transferInfo',
              query:{
                item:item
              }
            })
        }
    }

}
</script>

<style scoped>
.item-wrap {
  box-sizing: border-box;
}

.item-title {
  height: 20px;
  padding: 0 17px;
  line-height: 20px;
  font-size: 12px;
  color: #91959a;
  background: #f6f6f6;
  /*font-weight: lighter;*/
}

.item-big {
  width: 100%;
  box-sizing: border-box;
  height: 70px;
  padding: 0 15px;
  display: flex;
  align-items: center;
}

.item-big:active {
  background: #f0f0f0;
}

.item-left {
  width: 153px;
  display: flex;
  align-items: center;
}

.item-mid {
  text-align: left;
  flex: 1;
  font-size: 14px;
  color: #20242A;
  padding-right: 5px;
}

.itme-right {
  text-align: right;
  font-size: 16px;
  font-weight: bold;
  position: relative;
}

.home-img {
  width: 40px;
  height: 40px;
  margin-right: 15px;
}

.home-time-wrap {
  font-size: 12px;
  color: #5b6066;
}

.home-time-top {
  margin-bottom: 8px;
}


.van-hairline--bottom {
  position: relative;
}

.van-hairline--bottom:after {
  position: absolute;
  box-sizing: border-box;
  content: '';
  pointer-events: none;
  top: -50%;
  right: -50%;
  bottom: -50%;
  left: -50%;
  border: 0 solid #ebedf0;
  -webkit-transform: scale(0.5);
  transform: scale(0.5);
  border-bottom-width: 1px;
}
</style>