<template>
<!--pages/home/circleOfClass/circleOfClass.wxml-->
<div class="box">
  <div class="content">
    <div class="head">
        <van-image class="img" width="36" height="36" fit="cover" :src="item.appPhotoPath || defaultImg" >
            <template v-slot:loading>
                <van-loading type="spinner" size="20" />
            </template>
        </van-image>
      <div class="head_right">
        <div class="name">{{item.createUserName}}</div>
        <div class="date">{{item.createTime}}</div>
      </div>
    </div>
    <div class="text">{{item.summary}}</div>
    <van-image v-if="item.filePaths" class="contentImg imageClass" width="36" height="36" fit="contain" :src="item.filePaths" @click="previewImage()">
        <template v-slot:loading>
            <van-loading type="spinner" size="20" />
        </template>
    </van-image>
      <!-- <van-grid column-num="3" border="{{ false }}" gutter="{{ 5 }}">
        <van-grid-item use-slot wx:for="{{ list }}" wx:key="fileId">
        <van-image fit="cover" custom-class="contentImg" image-class="imageClass" src="{{item.file_path}}" data-file-path="{{ item.file_path}}" bindtap="predivImage" use-loading-slot >
        <van-loading slot="loading" type="spinner" size="20" vertical />
      </van-image>
        </van-grid-item>
      </van-grid> -->
      <div style="height:18px;margin-top:8px;">
          <van-image class="moreImg" width="28" height="18" fit="cover" :src="require('@/assets/images/more.png')" @click="showTransition">
            <template v-slot:loading>
                <van-loading type="spinner" size="20" />
            </template>
        </van-image>
       
         <div class="btnBox" v-if="show">
          <van-icon class="icon" name="comment-o" @click="showInput"/>
          <van-icon v-if="item.ifLike==0" class="icon" name="like-o" @click="isLike(0)"/>
          <van-icon v-if="item.ifLike>0" class="icon" name="like" color="#B52AF1" @click="isLike(1,item.ifLike)"/>
         </div>
   
      </div>
       <div class="commentBox">
        <div>
            <div class="jiao" v-if="item.likeNames||item.leaveMsg.length!=0"></div>
            <div class="likePeple" v-if="item.likeNames">{{item.likeNames}}</div>
            <div class="comment" v-if="item.leaveMsg.length!=0">
              <div v-for="leaveMsgItem in item.leaveMsg" :key="leaveMsgItem.commentId" :class="['com',id==leaveMsgItem.commentId&&isShowDelete&&(leaveMsgItem.createUserId==$store.state.user.userInfo.studentId||item.createUserId==$store.state.user.userInfo.studentId) ? 'active':'']" @click="showDelete(leaveMsgItem.commentId,item.createUserId)">
                <span class="name" @click.stop="reply(leaveMsgItem.createUserId,leaveMsgItem.leaveMsgName)">{{leaveMsgItem.leaveMsgName}}:</span>
                <span class="peopleCom" >{{leaveMsgItem.commentContent}}</span>
                <div v-if="id==leaveMsgItem.commentId&&isShowDelete&&(leaveMsgItem.createUserId==$store.state.user.userInfo.studentId||item.createUserId==$store.state.user.userInfo.studentId)" class="del" @click="del(leaveMsgItem.createUserId,leaveMsgItem.commentId)">删除</div>
              </div>
            </div>
          </div>
          <!-- 班级圈评论输入框 -->
	 <div class="subBtn" v-if="circleOfClassBtn">
       <van-field
       type="textarea"
        v-model="message"
        style="padding:10px 0 10px;"
        :placeholder="placeholderText"
        placeholder-style='color:#91959A;font-size:13px;'
        :border="false"
        :autosize="autosize"
        rows="1"
        clearable
        @input="change"
         maxlength="150"
      >
      <template #button>
         <van-button v-if="!disable" size="small" type="primary" @click="submit">提交</van-button>
        <van-button v-else size="small" type="primary" @click="hidesubBtn">取消</van-button>
    </template>
     
      </van-field>
    
  </div>
       </div>
  </div>

</div>
 

</template>
<script>
import {addLikeData,addLeaveMsgData,delData}  from '@/API/home'
import { ImagePreview,Dialog } from "vant";
export default {
    data(){
        return{
             defaultImg:require('@/assets/images/head.png'),
             show:false, 
            message:'',
            id:'',
            subBtnShow:false,
            disable:true,
            placeholderText:'说点什么吧',
            autosize: { maxHeight: 50, minHeight: 18 },
            list:[],
            imgArr:[],
            replyUserId:'',
            isShowDelete:false,
            createUserId:'',
            commentId:'',
            circleOfClassBtn:false,
        }
    },
    props:{
        item:{
        type:Object,
        default:()=>{return {}}
        },
       
    },
    components: {
     
  },
  computed: {},
  mounted(){},
  methods:{
       previewImage(){
           ImagePreview({
            images: [
                this.item.filePaths,
            ],
            onClose() {
                // do something
            }
            });
    },
    showTransition(){
      this.show=!this.show
    },
    //点赞
    isLike(val,ifLike){
      if(val==0){
        this.addLikeData()
      }else{
       this.createUserId=this.$store.state.user.userInfo.studentId
        this.commentId=ifLike
       this.delData()
      }
      
    },
    showInput(){
      this.placeholderText='说点什么吧'
        this.circleOfClassBtn=true
        this.show=false
    },
    // 班级圈评论收起评论框
hidesubBtn(){
    this.circleOfClassBtn=false
 },
 //判断评论内容是否为空
 change(){
   if(this.message.trim()==''){
     this.disable=true
   }else{
     this.disable=false
   }
 },
 // 班级圈评论提交
 async submit(){
   if(this.message!=''){
    var params = {
      "commentType":1,
      "classCircleId":this.item.id,
      "studentId":this.$store.state.user.userInfo.studentId,
      "classId":this.$store.state.user.userInfo.classId,
      "extId":this.$store.state.user.userInfo.schoolId,
      "dataSourcesType":this.$store.state.user.userInfo.type,
      "commentContent":this.message,
      "replyUserId":this.replyUserId,
      "customerId":this.$store.state.user.userInfo.customerId
    }
    const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
        });
    const res = await addLeaveMsgData(params)
   toast.clear()
    if(res && res.rsCode=='AAAAAAA'){
        this.$emit('getPageList',res.data.dataInfo);
      this.message=''
        this.disable=true
        this.circleOfClassBtn=false
    }else{
      this.$toast(res.rsMsg||'请求失败');
    }
   }
    
 },
 //点赞
 async addLikeData(){
   var params = {
     "commentType":0,
     "classCircleId":this.item.id,
     "studentId":this.$store.state.user.userInfo.studentId,
     "classId":this.$store.state.user.userInfo.classId,
     "extId":this.$store.state.user.userInfo.schoolId,
     "dataSourcesType":this.$store.state.user.userInfo.type,
     "customerId":this.$store.state.user.userInfo.customerId
   }
  const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
        });
   const res = await addLikeData(params)
   toast.clear()
   if(res && res.rsCode=='AAAAAAA'){
     this.show=false
     this.$emit('getPageList',res.data.dataInfo);
   }else{
    this.$toast(res.rsMsg||'请求失败');
   }
   
},
//取消点赞以及删除评论
async delData(){
  var params = {
     "classCircleId":this.item.id,
    "commentId":this.commentId,
    "createUserId":this.createUserId,
    "studentId":this.$store.state.user.userInfo.studentId,
    "classId":this.$store.state.user.userInfo.classId,
    "extId":this.$store.state.user.userInfo.schoolId,
    "dataSourcesType":this.$store.state.user.userInfo.type,
    "customerId":this.$store.state.user.userInfo.customerId
  }
  const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: '加载中',
        });
  const res = await delData(params)
  toast.clear()
  if(res && res.rsCode=='AAAAAAA'){
    this.show=false
    this.circleOfClassBtn=false
      this.$emit('getPageList',res.data.dataInfo);
  }else{
   this.$toast(res.rsMsg||'请求失败');
  }
  
},
//回复朋友评论
reply(id,name){
  //console.log("huifu",e)
    if(name){
      this.message=''
        this.circleOfClassBtn=true
        this.show=false
        this.placeholderText="回复："
        this.replyUserId=id
    }else{
      this.placeholderText='说点什么吧'
    }
  },
  //是否展示删除按钮
  showDelete(commentId,createUserId){
        this.id=commentId
       this.createUserId=createUserId
       this.isShowDelete=!this.isShowDelete
  
  },
  //删除评论
  del(createUserId,commentId){
    Dialog.confirm({
      message: '确定删除此评论？',
    }).then(() => {
      this.createUserId=createUserId
        this.commentId=commentId
       this.delData()
    });
  }
  }
}
</script>
<style scoped lang="less">
.box{
  padding:0 12px;
}
.content{
  border-top: 1px solid #EFEFEF;
  margin-top: 10px;
}
.head{
  min-height: 36px;
  width: 100%;
  margin: 14px 0 12px;
}
.head .img{
margin-right: 12px;
float: left;
}
.head .head_right .name{
  color: #FF9F00;
  font-size:15px;
font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
line-height:15px;
margin: 2px 0 6px ;
}
.head .head_right .date{
  color: #91959A;
  font-size:10px;
font-family:PingFangSC-Regular,PingFang SC;
line-height: 10px;
}
.content .text{
  font-size:15px;
  font-family:PingFangSC-Regular,PingFang SC;
  color:rgba(32,36,42,1);
  line-height:20px;
  word-break: break-all;
}
.content .contentImg{
  width:100%;
  height: 134px;
  /* height:80px;
  width: 80px; */
  overflow: hidden;
  margin-top: 12px;
  border-radius:3px;
}
.content .imageClass{
  max-width:100%;
  max-height: 134px;
  /* height:80px;
  width: 80px; */
  border-radius:3px;
}
.content .van-grid-item__content{
  padding: 0!important;
}
.content .moreImg{
  float: right;
  height: 18px;
  width: 28px;
}
.content .btnBox{
  background-color: #ECECEC;
  border-radius: 3px;
  width: 70px;
  float: right;
  margin-right: 8px;
}
.content .btnBox .icon{
  margin: 2px 9px 0;
}
.content .commentBox{
  margin-top: 16px;
  background-color: #F7F7F7;
  border-radius:3px;
  width: 100%;
  position: relative;
}
.content .commentBox .jiao{
  position: absolute;
  top: -7px;
  left:11px;
   width: 0;
    height: 0;
    border-left: 7px solid transparent;
    border-right: 7px solid transparent;
    border-bottom: 7px solid #F7F7F7;
}
.content .commentBox .likePeple{
  min-height: 20px;
  padding: 4px 8px;
  font-size:12px;
font-family:PingFangSC-Regular,PingFang SC;
color:rgba(255,159,0,1);
line-height: 20px;
border-bottom: 1px solid #EFEFEF;
}
.content .commentBox .comment{
  font-size:12px;
  font-family:PingFangSC-Regular,PingFang SC;
  line-height: 20px;
  padding: 0 8px 8px;
  margin:8px 0 4px 0;
  
}
.content .commentBox .comment .com{
  position: relative;
}
.content .commentBox .comment .name{
  color: #FF9F00;
  
}
.content .commentBox .comment .peopleCom{
  color: #20242A;
  word-break: break-all;
}
.subBtn{
  width: 100%;
  min-height:18px;
}
.subBtn /deep/.van-field__control{
  box-sizing:content-box;
  -moz-box-sizing:content-box; /* Firefox */
-webkit-box-sizing:content-box; /* Safari */
  min-height:18px!important;
  background-color: #F7F7F7!important;
  padding:7px 8px!important;
  width: 80%!important;
  border-radius:3px;
  z-index: 0;
  line-height: 18px;
}
.subBtn .van-button--small{
  border-radius:3px;
}
.del{
  background-color: #fff;
  box-shadow:0px 0px 10px #91959A;
  border-radius: 3px;
  text-align: center;
  height: 30px;
  line-height: 30px;
  color: #20242A;
  font-size: 14px;
  width: 40px;
  position: absolute;
  right: 16px;
  top:-25px;
}
.active{
  background-color: #EFEFEF;
}
</style>