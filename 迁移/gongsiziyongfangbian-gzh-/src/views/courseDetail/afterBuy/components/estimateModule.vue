<template>
<div class="estimateMBox">
  <!-- 发布评价 -->
  <div class="release">
    <div style="color:#20242A;font-size:15px;">我的评价</div>
      <div class="dafen">
        <span style="color:#5B6066;font-size:15px;margin-right:7px;line-height:15px;">请打分：</span>
        <van-rate v-model="value" @change="onChange" size="15" color="#FBA503" void-color="#FBA503" />
      </div>
       
        <van-field
          v-model="estimate"
          style="padding:8px 11px;height: 60px; background-color: #F4F5F7;border:1px solid #D4D4D4;font-size:13px;color:#20242A;border-radius:3px;"
          placeholder-style='color:#91959A;font-size:13px;'
          placeholder="说点什么吧......"
          type="textarea"
          maxlength="200"
          :border="false"
          cursor-spacing="20"
          :show-confirm-bar="false"
          @input="change"
         />
      <div style="width:100%;height:25px;"><van-button round size="small" color="#FF9F00" class="btn" @click="addEvaluation" :disabled="disabled">发表</van-button></div> 
  </div>
  <div style="padding:16px;background:#fff;">
   <div style="color:#20242A;font-size:15px;">学员评价</div>
    <div class="box" v-for='item in estimateList' :key='item.studentEvaluationId'>
    <div class="user">
     <van-image width="36" height="36" fit="cover" round :src="item.evalStudentImage || defaultImg" >
      <template v-slot:loading>
        <van-loading type="spinner" size="20" />
      </template>
    </van-image>
        <div class="estimate">
          <div class="userName">{{item.evalStudent}}</div>
          <div class="date">{{item.evalTime}}</div>
        </div>
        <van-rate class="van-rate-class" v-model="item.evalScore" readonly size="14" color="#FF9F00" void-color="#FF9F00" />
  </div>
      <div class="right">
        <span class="estimateText">{{item.evalContent}}</span>
      </div>
    </div>
  </div>
</div>

</template>
<script>
import {addEvaluation}  from '@/API/courseDetail'
export default {
    data(){
        return{
            defaultImg:require('@/assets/images/head.png'),
             value:5,
            estimate:'',
            disabled:true
        }
    },
    props:{
      estimateList:{
        type:Array,
        default:()=>{return []}
        },
        courseId:{
            default:null,
        },
        schoolId:{
            default:null,
        },
    },
    components: {
     
  },
  computed: {},
  mounted(){},
  methods:{
      onChange(value) {
      this.value= value
    },
    //判断评论内容是否为空
 change(){
  if(this.estimate.trim()==''){
    this.disabled=true
  }else{
    this.disabled=false
  }
},
    //发表评价
    addEvaluation(){
      var params = {
        "courseId":this.courseId,
        "studentId":this.$store.state.user.userInfo.studentId,
        "evalContent":this.estimate,
        "evalScore":this.value,
        "schoolId":this.schoolId,
    customerId:this.$store.state.user.userInfo.customerId
      }
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
        });
      addEvaluation(params).then(res=>{
       toast.clear()
    //  console.log(res)
      if(res && res.rsCode=='AAAAAAA'){
        this.$toast('发表成功');
        this.estimate=''
        this.$emit('getEvalList','1');
      }else{
       this.$toast(res.rsMsg||'请求失败');
      }
    })
    },
  }
}
</script>
<style scoped lang="less">
.estimateMBox .box{
  width: 100%;
  background-color: #fff;
  border-bottom:1px solid #F2F2F2;
  padding-top:16px ;
}
.estimateMBox .box .user{
  width:100%;
  display: flex;
  min-height: 36px;
}
.estimateMBox .box .user .estimate{
  flex: 1;
  
}
.estimateMBox .box .user .estimate .userName{
  color: #20242A;
  margin:0 10px;
  font-size:15px;
   word-break:break-all;
}
.estimateMBox .box .user .estimate .date{
  color: #91959A;
  font-size:13px;
  margin:0 10px;
}

.estimateMBox .box .right{
  margin:10px 10px 10px 46px;
}
.estimateMBox .box .right .text{
  display: flex;
  font-size: 12px;
  color: #8F8F8F;
  min-height: 20px;
  line-height: 20px;
}
.estimateMBox .box .right .estimateText{
  line-height: 20px;
  font-size: 15px;
  color: #20242A;
   word-break:break-all;
}
.estimateMBox .release{
  background-color: #fff;
  min-height: 100px;
  padding:18px 16px;
  margin-bottom: 10px;
}
.estimateMBox .release .dafen{
  margin:16px 0 12px;
  height: 25px;
  line-height: 25px;
}
.estimateMBox .release /deep/.van-field__control{
  height: 60px!important;
}
.estimateMBox .btn{
  float: right;
  height: 24px;
  width: 49px;
  font-size: 12px;
  margin-top: 12px;
}
</style>