<template>
<div class="imgBox">
<van-grid column-num="2" :border="false" :gutter="12">
  <van-grid-item use-slot v-for="item in list" :key="item.albumId" @click="goDetail(item.albumId,item.albumName)" >
    <image class="img" :src="item.filePath"/>
    <div class="title">{{item.albumName}}</div>
    <div class="date">{{item.updateTime}}更</div>
    <div class="num">{{item.fileNum}}张</div>
  </van-grid-item>
</van-grid>
 
</div>
</template>
<script>
import {
  getAlbumList
} from '@/API/home'
export default {

    data(){
        return{
            list:[]
        }
    },
    components: {
     
  },
  computed: {},
  mounted(){
      this.getAlbumList()
  },
  methods:{
      goDetail(albumId,albumName){
          this.$router.push({
            name:"classPhotoDetail",
        　　query:{
            albumName: albumName,
            albumId:albumId
        }
        }) 
      },
      getAlbumList(){
        var params = {
          dataSourcesType:this.$store.state.user.userInfo.type,
           studentId:this.$store.state.user.userInfo.studentId,
            classId:this.$store.state.user.userInfo.classId,
            extId:this.$store.state.user.userInfo.schoolId,
            customerId:this.$store.state.user.userInfo.customerId
        }
       const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
        getAlbumList(params).then(res=>{
         toast.clear()
        if(res && res.rsCode=='AAAAAAA'){
        this.list=res.data.list
        }else{
        this.$toast(res.rsMsg||'请求失败');
        }
        })
    },
  }
}
</script>
<style scoped lang="less">
.imgBox{
  padding:20px 4px;
  background: #fff;
  min-height: 100%;
  box-sizing: border-box;
}
.imgBox .van-grid-item__content{
  padding: 0;
}
.imgBox .img{
  width: 100%;
  height: 150px;
  border-radius:3px;
}
.imgBox .title{
  width: 100%;
color: #20242A;
font-size: 16px;
text-align: left;
margin: 10px 0 5px;
}
.imgBox .date{
  width: 100%;
  color: #91959A;
  font-size:12px;
  text-align: left;
  margin-bottom: 8px;
}
.num{
  width: 100%;
  color: #5B6066;
  font-size:15px;
  text-align: left;
}
</style>