<template>
<!-- 填空题 -->
<div class="box">   
   <div class="question">{{homeWork.workTopicName}}</div>
      <van-field
        v-model="homework.answer"
        style="padding:0;"
        placeholder="请输入您的答案"
        placeholder-style='color:#91959A;font-size:13px;'
        :border="false"
        @input="onChange"
        type="textarea"
        :focus="true"
         maxlength="500"
        :show-word-limit="true"
      />
</div>
</template>
<script>
export default {

    data(){
        return{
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
  },
  methods:{
       onChange(e){
      this.$emit('isDisabled',this.homework);
    }
  }
}
</script>
<style scoped lang="less">
.box{
  margin-bottom: 16px;
}
.question{
  color: #20242A;
  font-size: 15px;
  min-height: 28px;
  line-height: 28px;
  vertical-align: top;
 display: inline;
  word-break:break-all;
}
.box /deep/.van-field__control{
  background-color: #F4F5F7;
  font-size: 15px;
  color: #20242A;
  min-height: 70px;
  line-height: 20px;
  padding:3px;
  margin-top: 20px;
}

</style>