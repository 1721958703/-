
<template>
<div>
 <div class="box" v-for="(item,index) in messageList" :key="item.noticeId">
  <div :class="['messageBox',className? 'borderClass':'']" hover-class="messageHover" @click="goDetail(item.noticeId)">
    <div :class="['dot',className? 'dothaveColor':'dotnoColor']"></div>
    <div class="text">
      <div class="message">{{item.noticeTitle}}</div>
      <div class="date">{{item.updateTime}}</div>
    </div>
    
  </div>
</div>
</div>
</template>

<script>

export default {
  data(){
    return{

    }
  },
  props:{
      messageList:{
      type:Array,
      default:()=>{return []}
    },
    className:{
      type:Boolean,
      default:false
    }
   
  },
  components: {},
  computed: {
   
  },
  mounted(){
    
  },
  methods:{
goDetail(noticeId){
    this.$router.push({
        name:"messageDetail",
    　　query:{
        noticeId: noticeId
        }
    }) 
   
    }
  },
};
</script>
<style scoped lang="less">
.box{
  min-height: 50px;
  background-color: #fff;
 padding:0 16px;
}
.box .messageBox{
  width: 100%;
  min-height: 35px;
  color: #222222;
  padding-top: 10px;
  display: flex;
}
.borderClass{
  border-top: 1px solid #F2F2F2;
  padding-bottom: 10px;
}
.box .messageBox:active{
  color:#B52AF1;
}
.box .messageBox .dot{
  height: 8px;
  width: 8px;
  border-radius: 50%;
  margin:4px 10px 0 0;
  display: inline-block;
}
.box .messageBox .dothaveColor{
  background-color:#B52AF1;
}
.box .messageBox .dotnoColor{
  background-color:#d8d8d8;
}
.box .messageBox .text{
  flex:1;
  display: inline-block;
}
.box .messageBox .message{
  /* width: 300px; */
  font-size: 15px;
  /* overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap; */
}
.box .messageBox .date{
  font-size: 12px;
  color: #888888;
  margin-top: 6px;
}
</style>