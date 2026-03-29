<template>
<div style="margin-bottom:16px;">
  <div class="question">{{homework.workTopicName}}</div>
  <div class="answerBtn">
      <van-button plain hairline size="small" :class="['setting-border', homework.answer==0?'selected':'']" @click='tOrfBtn(0)'>正确</van-button>
      <van-button plain hairline size="small" :class="['setting-border',homework.answer==1?'selected':'']" @click='tOrfBtn(1)'>错误</van-button>
  </div>
</div>
</template>
<script>
export default {

    data(){
        return{
            tOrf:'',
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
  },
  methods:{
      // 判断题
    tOrfBtn(val){
        let id = val
        this.homework.answer= id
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
.answerBtn{
  text-align: left;
}
.answerBtn .setting-border{
  width:30px;
  height: 28px;
  line-height: 28px;
  border-radius: 3px;
  background-color: #F4F5F7;
  color: #5B6066;
  font-size: 14px;
  text-align: center;
  font-family: -apple-system;
   margin:20px 16px 0 0;
   display: inline-block;
  }
.answerText{
  padding:0 16px;
  height: 28px;
 line-height: 28px;
  font-size: 14px;
  color: #5B6066;
  background-color: #F4F5F7;
  margin-top: 12px;
  border-radius:3px;
}
.answerBtn .selected{
  background-color: #B52AF1;
  color: #fff;
  border-radius: 3px;
}
</style>