<template>
<div class="gradeBox">
    <div  style=' position: sticky; top:0;z-index:9999;'>
          <van-search
          v-model="value"
          input-align="center"
          shape="round"
          background="#fff"
          show-action
          maxlength="30"
          placeholder="输入关键字搜索热门班级"
         @search="onSearch"
        >
        <template #action>
          <div v-if="value!=''" @click="onSearch" style="color:#8F8F8F;">搜索</div>
        </template>
        </van-search>
      </div>
<!-- 更多班级-->
 <van-list
    v-model="loading"
    :finished="finished"
    finished-text="没有更多了"
    :error.sync="error"
    error-text="请求失败，点击重新加载"
    :immediate-check="false"
    @load="getSearchClassesList"
    >
    <moreGradeMoudule v-for="item in gradeList" :key="item.classId" :item='item'></moreGradeMoudule>
    </van-list>
</div>

</template>
<script>
import {getSearchClassesList}  from '@/API/grade'
import moreGradeMoudule from '@/components/moreGradeMoudule'
export default {
    name:'grade',

    data(){
        return{
            value:'',
            finished:false,
            loading:false,
            error:false,
            pageNum:1,
            pageSize:10,
            gradeList:[]
        }
    },
    components: {
     moreGradeMoudule
  },
  computed: {},
  mounted(){
      this.getSearchClassesList()
  },
  methods:{
   // 搜索按钮
onSearch(){
    this.finished=false
    this.loading=false
    this.error=false
    this.pageNum=1
    document.documentElement.scrollTop=0
    this.getSearchClassesList()
},
//获取推荐班级
getSearchClassesList(){
  var params = {
	    pageSize:this.pageSize,
        pageNum:this.pageNum,
        schoolId:this.$store.state.user.userInfo.schoolId,
        className:this.value,
        customerId:this.$store.state.user.userInfo.customerId
    }
    this.loading = true;
    this.error = false;
    getSearchClassesList(params).then(res=>{
    
    if(res && res.rsCode=='AAAAAAA'){
        var resList =  res.data.list  //接口返回数据
        var dataList = this.gradeList // 此时的data数据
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
        this.gradeList=endList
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
    })
    },
  }
}
</script>
<style scoped lang="less">
</style>