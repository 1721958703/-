<template>
<div class="class-score">	
	<classScoreModule v-for="item in list" :key="item.id" :item="item"/>
	<div v-if="list&&list.length==0" style="text-align:center;color:#20242A;padding-top:100px;">暂无数据</div>
</div>
</template>

<script>
import {
  getScoreList
} from '@/API/home'
import classScoreModule from '@/components/classScoreModule'
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
export default {

    data(){
        return{
            list:null
        }
    },
    components: {
     classScoreModule
  },
  computed: {},
  mounted(){
      this.getScoreList()
  },
  methods:{
      getScoreList(){
        var params = {
        studentId:this.$store.state.user.userInfo.studentId,
        extId:this.$store.state.user.userInfo.schoolId,
        customerId:this.$store.state.user.userInfo.customerId
        }
        this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
       const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
        getScoreList(newParams).then(res=>{
             toast.clear()
            if(res && res.rsCode=='AAAAAAA'){
                this.list=res.data.list
                }else{
                this.$toast(res.rsMsg||'请求失败');
            }
        })
    }
  }
}
</script>
<style scoped lang="less">
.class-score{
  padding: 0 16px 15px;
  overflow-y: hidden;
}

</style>