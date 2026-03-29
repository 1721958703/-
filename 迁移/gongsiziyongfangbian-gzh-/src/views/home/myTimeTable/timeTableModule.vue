<template>
<div class="con">
    <div class="conLeft">
      <!-- <van-icon wx:if="{{item.state==1}}" name="checked" color="#B52AF1" size="12px"/> -->
      <van-icon name="circle" color="#979797" size="12px"/>
      <div v-if="last=='1'" class="line"></div>
    </div>
    <div class="center">{{item.timeInfo}}</div>
    <div class="left-wrap">
    <div class="left" :style="{color:color[0],backgroundColor:color[1]}">{{item.courseName}}</div>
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
    last:{
      type:String,
      default:''
    },
  },
    components: {
     
  },
  computed: {
      color(data){
        var map ={"语文":["#FFB82B","rgba(255,184,43,0.2)"],"数学":["#EA4984","rgba(234,73,132,0.2)"],"英语":["#5ED5C2","rgba(122,202,189,0.2)"],"物理":["#3ce299","#defaee"],"化学":["#8760C0","rgba(135,96,192,0.2)"],"生物":["#FF863B","rgba(255,134,59,0.2)"],"午休":["#488FFF","rgba(72,143,255,0.2)"],"自习":["#4EE5DF","rgba(78,229,223,0.2)"]}
        var tr = ''
        if(!!this.item.courseName){
       this.item.courseName.indexOf("语文")>-1 ?  tr = '语文' :''
       this.item.courseName.indexOf("数学")>-1 ?  tr = '数学' :''
       this.item.courseName.indexOf("英语")>-1 ?  tr = '英语' :''
       this.item.courseName.indexOf("物理")>-1 ?  tr = '物理' :''
       this.item.courseName.indexOf("化学")>-1 ?  tr = '化学' :''
       this.item.courseName.indexOf("生物")>-1 ?  tr = '生物' :''
       this.item.courseName.indexOf("午休")>-1 ?  tr = '午休' :''
       this.item.courseName.indexOf("自习")>-1 ?  tr = '自习' :''
      return map[tr] || ["#46C4F4","rgba(70,196,244,0.2)"]
     }else{
       return map[tr] || ["#46C4F4","rgba(70,196,244,0.2)"]
     }
    }
  },
  mounted(){
  },
  methods:{}
}
</script>
<style scoped lang="less">
.con{
  padding: 0 0 0 16px;
  width: 100%;
  box-sizing: border-box;
  height: 72px;
  display: flex;
}
.conLeft{
  width:12px;
  float: left;
}
.conLeft .line{
  height: 55px;
  width: 1px;
  background-color: #979797;
  margin: -5px auto 0;
}
.center{
  font-size:12px;
font-weight:400;
color:rgba(32,36,42,1);
line-height: 20px;
margin:0 12px 0 6px;
float: left;
}
.left-wrap{
  flex: 1;
  box-sizing: border-box;
  padding-right: 25px;
}
.left{
  padding:5px;
  box-sizing: border-box;
 height: 60px;
  background-color: rgba(122,202,189,0.2);
  color: #5ED5C2;
  float: left;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size:16px;
  border-radius:3px;
}
</style>