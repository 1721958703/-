<template>
<div class="teachBox">
  <van-grid direction="horizontal" :border='false' column-num="2" :gutter="10">
    <van-grid-item use-slot v-for='(item,index) in newList' class='["item" , `item${index}`]' :to='item.url' :key='index'>
        <van-image class="img" width="40" height="40" fit="contain" :src="item.icon" />
        <div class="gride-tip"> {{item.text}} </div>
    </van-grid-item>
  </van-grid>
</div>
</template>
<script>
import {getHomePageSetList} from '@/API/found'
export default {
    name:'myTeach',

    data(){
        return{
            itemArr: [
            { icon: require('@/assets/images/teachAndLearn/teachCourse.png'),text: '在教课程',url: 'teach/teachingCourse',functionCode:109},
            { icon: require('@/assets/images/teachAndLearn/teachgrade.png'),text: '在教班级',url: 'teach/teachingClass',functionCode:110},
            { icon: require('@/assets/images/teachAndLearn/piyue.png'),text: '作业批阅',url: 'teach/perusalList',functionCode:111}
            ],
            newList:[]
        }
    },
    components: {
     
  },
  computed: {},
  mounted(){
    this.getHomePageSetList()
  },
  methods:{
    getHomePageSetList(){
    let schoolId=this.$store.state.user.userInfo.schoolId||'0'
    var params = {
      schoolId:schoolId,
      customerId:this.$store.state.user.userInfo.customerId
    }
    const toast = this.$toast.loading({
    duration: 0, // 持续展示 toast
    forbidClick: true,
    message: '加载中',
    });
    getHomePageSetList(params).then(res=>{
     toast.clear();
     if(res && res.rsCode=='AAAAAAA'){
       var homeList = []
          var newList=[]
          homeList = res.data.list.filter(item=>{
              return  item.state == 0
          })
          homeList.forEach((item) => {
            this.itemArr.forEach(i => {
                if(item.functionCode === i.functionCode){
                  i.text=item.functionName
                return newList.push(i)
                }
            })
          
        })
        this.newList=newList
     }else{
      this.$toast(data.rsMsg||'请求失败');
     }
    })
  },
  }
}
</script>
<style scoped lang="less">
.teachBox{
  padding:16px 6px;
}
.teachBox .van-grid-item{
  border-radius:2px;
}
.teachBox .item{
  display: flex;
  flex-direction: row;
}
.teachBox .img{
 margin-right: 18px;
}
.gride-tip{
  color: #222;
  font-size:15px;
}
</style>