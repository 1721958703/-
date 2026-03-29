<template>
 <!-- 单选题 -->
 <div style="margin-bottom:16px;">
  <div class="question">{{homework.workTopicName}}</div>
  <div v-for="(answeritem,index) in list" :key='index' class="answer" @click='selectApply(answeritem.label)'>
    <div :class="['answerText',homework.answer==answeritem.label?'selected':'']" >{{answeritem.label}}、{{answeritem.anser}}</div>
  </div>
</div>
</template>
<script>
export default {

    data(){
        return{
            idx:'',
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
      this.$emit('isDisabled',this.homework);
      this.load()
  },
  methods:{
      load(){
      this.list=JSON.parse(this.homework.workTopicContent)
    },
    //单选
    selectApply(val){
      let label = val
      this.homework.answer= label
      console.log("单选",this.homework)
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