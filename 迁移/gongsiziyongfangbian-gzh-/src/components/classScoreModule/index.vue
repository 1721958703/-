<template>
	<div class="box">
			<div class="course">{{item.courseType}}</div>
			<div class="center">
				<div class="courseName">{{item.courseName}}</div>
				<div class="date">考试时间：{{item.examTime}}</div>	
			</div>
      <div style="min-height: 44px;display: flex;justify-content: center;align-items: center;">
      	<div class="scoreBox">
          <div class="score">{{item.score}}</div>
          <div class="text">考试成绩</div>
			  </div>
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
    }
  },
    components: {
     
  },
  computed: {},
  mounted(){},
  methods:{}
}
</script>
<style scoped lang="less">
.box{
  min-height: 44px;
  border-radius:3px;
  background-color: #fff;
  margin-top: 15px;
  padding:23px 0 23px 12px;
  display: flex;
}
.box .course{
  max-width: 48px;
  background-color: #FF7E2B;
  border-radius:3px;
  font-size:14px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  padding:11px 8px;
}
.box .center{
  flex: 1;
}
.box .center .courseName{
    color: #20242A;
    font-size:16px;
    font-weight:500;
    line-height: 22px;
    margin:0 12px 0 16px;
}
.box .center .date{
  font-size:12px;
  color: #20242A;
  margin:5px 12px 0 16px;
}
.box .scoreBox{
  height: 44px;
  border-left: 1px solid #979797;
  width: 80px;
  padding:0 12px;
}
.box .scoreBox .score{
color: #FE3E23;
text-align: center;
font-size:24px;
line-height: 28px;
font-weight:500;
}
.box .scoreBox .text{
  color: #91959A;
  font-size:12px;
  text-align: center;
}
</style>