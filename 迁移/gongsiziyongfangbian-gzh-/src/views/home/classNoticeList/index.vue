<template>
<div class="warp">
    <div class="messageBox" v-for="item in list" :key="item.id" @click="toDetail(item.id)">
        <van-icon name="envelop-o" color="#FE3E23" size="22px" style="margin:19px 12px 19px 10px;float:left;"/>
        <div class="message">{{item.title}}</div>
        
        <van-icon name="arrow" size="16px" color="#20242A" style="margin:19px 12px 19px 5px;float:right;" />
        <div class="date">{{item.updateTime}}</div>
    </div>
    <div v-if="list&&list.length==0" style="text-align:center;color:#20242A;padding-top:100px;">暂无数据</div>
</div>
</template>

<script>
import {
  getList
} from '@/API/home'
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
export default {
    name:'classNoticeList',
    data(){
        return{
            list:null
        }
    },
    components: {
     
  },
  computed: {},
  mounted(){
      this.getList()
  },
  methods:{
      //获取所有班级通知
    async getList(){
    var params = {
        classId:this.$store.state.user.userInfo.classId,
        dataSourcesType:this.$store.state.user.userInfo.type,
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
    const res = await getList(newParams)
    toast.clear()
    if(res && res.rsCode=='AAAAAAA'){
        this.list=res.data.list
    }else{
       this.$toast(res.rsMsg||'请求失败');
    }
    },
    toDetail(id){
        this.$router.push({
            name:"classNoticeDetail",
        　　query:{
            id: id
        }
        }) 
       
    },
  }
}
</script>
<style scoped lang="less">
.warp{background-color: #fff;padding-bottom: 12px;min-height: 100%;box-sizing: border-box;}
.messageBox {
  height: 55px;
  background-color: #fff;
  margin:0 16px;   
  border-radius: 3px;
  border-bottom: 1px solid #F2F2F2;
  overflow: hidden;
}

.messageBox .message {
  width: 40%;
  font-size:16px;
font-family:PingFangSC-Regular,PingFang SC;
color:rgba(8,8,8,1);
  line-height: 55px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  float: left;
}

.messageBox .date {
  float: right;
  font-size:12px;
font-family:PingFangSC-Regular,PingFang SC;
  line-height: 55px;
  color: #5B6066;
}
.messageBox .textColor{
  color: #91959A;
}
</style>