<template>
<!-- tab切换待完成和已完成和已过期 -->
<div class="box">

<van-tabs sticky swipe-threshold='4' color="#B52AF1" title-active-color="#B52AF1" title-inactive-color="#91959A" line-width="60" @click="onClick">
  <van-tab title="待完成" ></van-tab>
  <van-tab title="已完成" ></van-tab>
  <van-tab title="已过期" ></van-tab>
   <!-- <myCourseModule wx:for="{{courseList}}" item="{{item}}" wx:key="index"/> -->
   <workList v-for="(item,index) in workList" :item="item" :completedState="completedState" :key="index"/>
   <div v-if="workList&&workList.length==0" style="text-align:center;color:#20242A;margin-top:100px;">暂无数据</div>
</van-tabs>

</div>
</template>
<script> 
import {
  getList
} from '@/API/myHomeWork'
import workList from './workList'
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
export default {
    name:'myHomeWork',

    data(){
        return{
            completedState:0,
            workList:null
        }
    },
    components: {
     workList
  },
  computed: {},
  mounted(){
       this.getList()
  },
  methods:{
      onClick(name, title) {
        this.completedState=name
        this.getList()
        },
        //作业列表
        getList(){
            var params = {
            studentId:this.$store.state.user.userInfo.studentId,
            extId:this.$store.state.user.userInfo.schoolId,
            completedState:this.completedState,
            customerId:this.$store.state.user.userInfo.customerId
            }
            this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
           const toast = this.$toast.loading({
                duration: 0, // 持续展示 toast
                forbidClick: true,
                message: '加载中',
            });
            getList(newParams).then(res=>{
            toast.clear()
            if(res && res.rsCode=='AAAAAAA'){
            this.workList=res.data.list
            }else{
                this.$toast(res.rsMsg||'请求失败');
            }
        })
    }
  }
}
</script>
<style scoped lang="less">
.box{
  padding-bottom:16px;
}


</style>