<template>
    <div class='type-wrap'>
        <div class='type-item' @click='typeItemCLick(item)' v-for='(item,index) in cateList' :key='index'>
          <img class='type-icon' :src="item.icon" alt="">
          <div class='type-no-wrap'>
            {{item.commercialName}}
          </div>
        </div>
      <div class='tyoe-item-cover' v-for='item in 3' :key='100 + item'></div>
    </div>
</template>

<script>
    export default {
        name: "TypeItem",
        data(){
            return{


            }
        },
        props:{
            cateList:{
                type:Array,
                default:()=>{
                    return[]
                }
            }
        },
        computed:{

        },
        methods:{
            typeItemCLick(item){
                this.$emit('typeClick' , item)
            }
        }

    }
</script>

<style scoped>
  .type-wrap{
    box-sizing: border-box;
    /*padding: 9px 15px;*/
    padding: 7px 15px;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
  }
  .type-item{
    box-sizing: border-box;
    /*padding: 9px 5px;*/
    padding: 7px 5px;
    min-width: 20%;
    max-width: 70px;
    display: flex;
    align-items: center;
    flex-direction: column;
    text-align: center;
    font-size: 14px;
    color: #20242a;
    border-radius: 2px;
  }
  .type-item:active{
    background: #f0f0f0;
  }
  .type-no-wrap{
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .tyoe-item-cover{
    height: 0;
    min-width: 20%;
    padding: 0px 5px;
  }
  .type-icon{
    width: 75px;
    max-width: 100%;
  }
</style>
