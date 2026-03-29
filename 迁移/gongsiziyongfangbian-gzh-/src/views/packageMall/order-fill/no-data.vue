<template>
    <div class='wrap'>
      无商品数据
    </div>
</template>

<script>
    export default {
        name: "no-date",
        data(){
            return{

            }
        },
        methods:{
            buy(){
                this.$router.replace({
                    name:'packageMall/home'
                })
            }
        }
    }
</script>

<style scoped>
.wrap{
  text-align: center;
  box-sizing: border-box;
  padding: 150px 10px 10px 10px ;
  color: #818181;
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
    padding: 8px 8px;
    padding-left: 11px;
    display: flex;
    align-items: center;
    justify-content: space-around;
  }
  .btn-buy:active{
    background: #bd1421;
  }
</style>
