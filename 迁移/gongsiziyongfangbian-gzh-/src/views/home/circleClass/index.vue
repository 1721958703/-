<template>
<div class="wrap">
     <van-list
        v-model="loading"
        :finished="finished"
        finished-text="没有更多了"
        :error.sync="error"
        error-text="请求失败，点击重新加载"
        :immediate-check="false"
        @load="getPageList1"
        >
    <div v-for='(item,index) in circleList' :key='index'>
       
        <circleOfClass :item='item' @getPageList="getPageList"/>
    </div>
   </van-list> 
    <!-- 新增朋友圈 -->
    <div class="addBox">
    <van-image fit="cover" height="54" width="54" class="jiaImg" :src="require('@/assets/images/jia.png')" @click="goAdd" />
    </div>
    
</div>
</template>
<script>
import circleOfClass from './circleOfClass'
import {getPageList}  from '@/API/home'
import { Dialog } from "vant";
export default {
    

    data(){
        return{
            circleList:[],
            message:'',
            finished:false,
            loading:false,
            error:false,
            pageNum:1,
            pageSize:10,
        }
    },
    components: {
     circleOfClass
  },
  computed: {},
  mounted(){
      this.getPageList1()
  },
  methods:{
      //跳转到新增朋友圈
goAdd(){
     this.$router.push({
        name:"newDynamic"
    }) 
 
},
getPageList(val){
    for(let i=0;i<this.circleList.length;i++){
            if (this.circleList[i]['id'] === val.id) {
            this.$set(this.circleList,i, val);
            }
        }
   
     
},
//获取班级圈列表
async getPageList1(){
  var params = {
	"pageSize":this.pageSize,
    "pageNum":this.pageNum,
    "extId":this.$store.state.user.userInfo.schoolId,
    "studentId":this.$store.state.user.userInfo.studentId,
    "dataSourcesType":this.$store.state.user.userInfo.type,
    "classId":this.$store.state.user.userInfo.classId,
    "customerId":this.$store.state.user.userInfo.customerId
  }
    this.loading = true;
    this.error = false;
    const res = await getPageList(params)
    if(res && res.rsCode=='AAAAAAA'){
            var resList =  res.data.list  //接口返回数据
            var dataList = this.circleList // 此时的data数据
            var endList = []
            var finished = false
            if(this.pageNum == 1){
            endList = resList
            }else{
            endList = dataList.concat(resList)
            }
            if(resList.length < this.pageSize){
            finished = true
            }
            this.circleList=endList
            this.pageNum++
            this.finished=finished
            this.loading = false;
            this.error = false;
        }else{
            this.$toast(res.rsMsg||'请求失败');
            this.finished = false;
            this.loading = false;
            this.error = true;
            }
    
    },
  }
}
</script>
<style scoped lang="less">
.wrap{ padding: 0 4px 80px;background-color: #fff;min-height: 100%;}
.wrap .addBox{
  height: 54px;
  width:54px;
position: fixed;
right: 9px;
bottom:60px;
}
</style>