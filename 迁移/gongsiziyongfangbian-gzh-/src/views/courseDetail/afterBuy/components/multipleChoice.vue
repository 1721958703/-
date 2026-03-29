<template>
<!-- 多选题 -->
 <div style="margin-bottom:16px;">
  <div class="question">{{homeWork.workTopicName}}</div>
  <div class="answer" v-for="(applyitem,index) in list" :key='index' @click='checkApply(index)'>
    <div :class="['answerText',applyitem.isSelect?'selected':'']">{{applyitem.label}}、{{applyitem.anser}}</div>
  </div>
  </div>
</template>
<script>
export default {
    data(){
        return{
            arr:[],
            list:[],
            homework:this.homeWork
        }
    },
    props:{
    homeWork:{
      type:Object,
      default:()=>{return {}}
    }
   
  },
    components: {
     
  },
  computed: {},
  mounted(){
       this.$emit('isDisabled',this.homeWork);
      this.isSelect()
  },
  methods:{
      //增加判断
    isSelect(){
      let list=JSON.parse(this.homework.workTopicContent)
      if(this.homework.answer){
        var arr = this.homework.answer.split(',');
        list.map((val,index)=>{
             val.isSelect = arr.indexOf(val.label) != -1 ? true : false;
          })
          
      }else{
        for(var i in list){
          list[i].isSelect=false
        }
      }
      this.list=list
    },
  //多选
  checkApply(index){
    var index = index;
    var item = this.list[index];
    item.isSelect = !item.isSelect;
    let arr = [];
        for (let i in this.list) {
            if(this.list[i].isSelect==true){
                arr.push(this.list[i].label)
            }
      }
      this.list=this.list
       this.homework.workTopicContent= JSON.stringify(this.list)
        this.homework.answer=arr.join(",")
      this.$emit('isDisabled',this.homework);
  },
  }
}
</script>
<style scoped lang="less">
.question{
  color: #20242A;
  font-size: 15px;
  line-height: 20px;
   word-break:break-all;
}
.answerText{
   padding:4px 16px;
  min-height: 20px;
 line-height: 20px;
  font-size: 14px;
  color: #5B6066;
  background-color: #F4F5F7;
  margin-top: 12px;
  border-radius:3px;
  word-break:break-all;
}
 .selected{
  background-color: #B52AF1;
  color: #fff;
  border-radius: 3px;
}
</style>