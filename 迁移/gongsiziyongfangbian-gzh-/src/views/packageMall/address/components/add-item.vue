<template>
  <div @click='select()'  class="van-cell van-cell--clickable van-address-item">
    <div   class="van-cell__value van-cell__value--alone van-address-item__value">
      <div   class="van-address-item__name">
        {{data.revName}}，{{data.recTel}}
        <span class='mar-le' v-if='data.defaultFlag=="0"'>默认</span>
      </div>
      <div   class="van-address-item__address">{{data.recAddress}}</div>
    </div>
    <div @click.stop='edit()' class='edit-wrap'>
      <i class="van-icon van-icon-edit van-address-item__edit"></i>
    </div>
  </div>
</template>

<script>
    export default {
        name: "add-item",
        data(){
            return{

            }
        },
        props:{
            data:{
                type:Object,
                default:()=>{
                    return{}
                }
            }
        },
        methods:{
            edit(){
                this.$emit('edit',this.data)
            },
            select(){
                this.$emit('select',this.data)
            }
        }
    }
</script>

<style scoped>
.mar-le{
  margin-left: 20px;
}
  .edit-wrap{
    width: 47px;
    position: absolute;
    right: 0;
    top: 0;
    height: 100%;
  }
  .van-address-item__address{
    word-break: break-all;

  }
</style>
