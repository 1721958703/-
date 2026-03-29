<template>
<div class="wrap">
  <!-- <text class="courseName">语文</text> -->
  <div class="messageBox" @click="toDetail">
    <van-image fit="cover" width="15" height="15" class="img" :src="require('@/assets/images/homeIcon.png')"/>
    <div class="message">{{item.title}}</div>
    <van-icon name="arrow" size="16px" color="#A9A9A9" style="margin:14px 0 12px 5px;float:right;" />
      <div class="date">{{item.updateTime}}</div>
  </div>
</div>
</template>
<script>
export default {

    data(){
        return{}
    },
    props:{
      item:{
        type:Object,
        default:()=>{return {}}
        },
        completedState:{
            type:Number,
            default:0
        }
    },
    components: {
     
  },
  computed: {},
  mounted(){},
  methods:{
       toDetail(){
           this.$router.push({
                name:"homeWorkDetail",
            　　query:{
                classHomeworkId: this.item.classHomeworkId,
                stuHomeworkId:this.item.stuHomeworkId,
                completedState:this.completedState,
            }
        }) 
     
    },
  }
}
</script>
<style scoped lang="less">
.courseName{
  color: #5B6066;
  font-size:12px;
  line-height: 24px;
  margin:0 16px;
}
.messageBox {
  height: 44px;
  background-color: #fff;
  padding:0 16px;   
}
.messageBox .img{
  float: left;
  margin:15px 12px 0 0 ;
}
.messageBox .message {
  width: 60%;
  font-size:16px;   
color:#20242A;
  line-height: 44px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  float: left;
}

.messageBox .date {
  float: right;
  font-size:12px;
font-family:PingFangSC-Regular,PingFang SC;
  line-height: 44px;
  color: #5B6066;
}
</style>