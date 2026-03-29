<template>
<div class="box">
    <div class="title">{{albumName}}</div>
    <van-grid column-num="3" :border="false" :gutter="5">
    <van-grid-item use-slot v-for="(item,index) in list" :key="item.fileId">
        <img class="img" :src="item.file_path" @click="previewImage(index)"/>
    </van-grid-item>
    </van-grid>
</div>
</template>
<script>
import {
  getAlbumById
} from '@/API/home'
import { ImagePreview } from "vant";
export default {
    data(){
        return{
            albumId:'',
            albumName:'',
            list:[],
            imgArr:[]
        }
    },
    components: {
     
  },
  computed: {},
  mounted(){
     this.albumName= this.$route.query.albumName
     this.getAlbumById()
  },
  methods:{
     previewImage(index){
           ImagePreview({
            images:this.imgArr,
            startPosition: index,
            onClose() {
                // do something
            }
            });
    },
       getAlbumById(){
        var params = {
        albumId:this.$route.query.albumId,
        extId:this.$store.state.user.userInfo.schoolId,
        customerId:this.$store.state.user.userInfo.customerId
        }
         const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
        getAlbumById(params).then(res=>{
        toast.clear()
        if(res && res.rsCode=='AAAAAAA'){
        let imgArr=[]
        for(let i in res.data.list){
            imgArr.push(res.data.list[i].file_path)
        }
        this.list=res.data.list,
        this.imgArr=imgArr
      
        console.log("imgArr",imgArr)
        }else{
        this.$toast(res.rsMsg||'请求失败');
        }
        })
    },
  }
}
</script>
<style scoped lang="less">
.box{
  padding: 14px 11px;
  background: #fff;
  min-height: 100%;
  box-sizing: border-box;
}
.title{
  color: #20242A;
  font-size:21px;
  line-height: 24px;
  margin:0 0 14px 5px;
  font-weight:500;
}
.dateBox{
  margin:0 0 12px 5px;
}
.dateBox .date{
  display: inline-block;
  color: #5B6066;
  font-size: 16px;
  margin-left:12px;
}
.box .van-grid-item__content{
  padding: 0;
}
.box .img{
  width: 100%;
  height: 99px;
  border-radius:3px;
}

</style>