<template>
    <div class='wrap'>
      您的购物车空空如也哦，快去选购吧
      <div class='btn-buy' @click='buy()'>
          马上去购物<van-icon name="arrow" />
      </div>
    </div>
</template>

<script>
    // import {goBackHome} from "@/utils/";

    export default {
        name: "no-date",
        data(){
            return{

            }
        },
        methods:{
            buy(){
               this.$router.go(-1)
            }
        }
    }
</script>

<style scoped>
.wrap{
  text-align: center;
  box-sizing: border-box;
  padding: 150px 10px 10px 10px ;
  flex: 1;
}
  .btn-buy{
    margin: 0 auto;
    margin-top: 30px;
    background: #D31625;
    width: 90px;
    color: rgba(255,255,255,0.9);
    font-size: 14px;
    border-radius: 8px;
    padding: 10px 8px;
    padding-left: 11px;
    display: flex;
    align-items: center;
    justify-content: space-around;
  }
  .btn-buy:active{
    background: #bd1421;
  }
</style>
