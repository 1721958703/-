<template>
<div class="workBox">
<div class="box">
    <div class="titleBox"><div class="verticalLine"></div><div class="title">作业标题</div></div>
    <div class="content" :style="{color:completedState==0?'#20242A':'#91959A'}">{{title}}</div>
</div>
 <div class="box">
    <div class="titleBox"><div class="verticalLine"></div><div class="title">作业内容</div></div>
    <div class="content" :style="{color:completedState==0?'#20242A':'#91959A'}"><div class="conBox" v-html="content"></div></div>
</div>
<div class="box" v-if="completedState!=2">
    <div class="titleBox"><div class="verticalLine"></div><div class="title">提交作业</div></div>
    <div class="content" v-if="completedState==1" style="color:#91959A;">
    {{commitContent}}
    <div class="uploaderBox">
    <van-uploader v-model="fileList1" max-count="1" :disabled="true" :deletable="false"/>
      <!-- <image class="img" src="{{$state.imgUrl + filePath}}" data-file-path="{{$state.imgUrl + filePath}}" bindtap="predivImage"/> -->
    </div>
    </div>
    <div class="content" v-if="completedState==0">
      <van-field
          v-model="estimate"
          placeholder-style='color:#91959A;font-size:15px;'
          placeholder="请输入您的答案"
          type="textarea"
          maxlength="500"
          show-word-limit
          clearable
          :border="false"
          cursor-spacing="20"
          class="van-field-class"
         />
         
        <div class="uploaderBox">
          <van-uploader v-model="fileList" max-count="1" accept="image/*" upload-text="上传作业" :after-read="afterRead">
            
          </van-uploader>
        </div>
    </div>
</div>
<div class="box" v-if="completedState==1">
    <div class="titleBox"><div class="verticalLine"></div><div class="title">教师评语</div></div>
    <div class="content" style="color:#20242A;">{{reviewContent}}</div>
    <div class="user">
         <div class="name">{{reviewUserName}}</div>
         <div class="date">{{reviewTime}}</div>
        </div>
</div>
  <div style="margin:70px 0 40px; padding:0 4px;" v-if="completedState==0">
    <van-button round color="#B52AF1" custom-style="font-size:18px;height:44px;" block @click="updateStudentData">提交</van-button>
  </div>
</div>
</template>
<script>
import {
  getDataById,
  getCompletedById,
  updateStudentData,
  uploadFile
} from '@/API/myHomeWork'
export default {
    name:'homeWorkDetail',

    data(){
        return{
            estimate:'',
            fileList: [],
            completedState:null,
            classHomeworkId:null,
            stuHomeworkId:null,
            title:'',
            content:'',
            commitContent:'',
            filePath:'',
            reviewContent:'',
            reviewTime:'',
            reviewUserName:'',
            fileList1:[],
            homeWorkImg:'',
            files: {
                name: "",
                type: ""
                },
        }
    },
    components: {
     
  },
  computed: {},
  mounted(){
      this.stuHomeworkId=this.$route.query.stuHomeworkId
      this.completedState=this.$route.query.completedState
      this.classHomeworkId=this.$route.query.classHomeworkId
      this.showState()
  },
  methods:{
      showState(){
    if(this.completedState==0){
      this.getDataById()
    }else if(this.completedState==1){
      this.getCompletedById()
    }else{
      this.getDataById()
    }
  },
//查看待完成作业内容
getDataById(){
  var params = {
    classHomeworkId:this.classHomeworkId,
    customerId:this.$store.state.user.userInfo.customerId
  }
  const toast = this.$toast.loading({
    duration: 0, // 持续展示 toast
    forbidClick: true,
    message: '加载中',
    });
  getDataById(params).then(res=>{
 toast.clear()
   if(res && res.rsCode=='AAAAAAA'){
    var text =res.data.content
    text = text.replace(/<img/gi, '<img style="max-width:100%;height:auto;float:left;display:block" ')
     this.title=res.data.title
      this.content=text
   }else{
    this.$toast(res.rsMsg||'请求失败');
   }
  })
},
//查看已完成作业内容
getCompletedById(){
  var params = {
    stuHomeworkId:this.stuHomeworkId,
    customerId:this.$store.state.user.userInfo.customerId
  }
 const toast = this.$toast.loading({
    duration: 0, // 持续展示 toast
    forbidClick: true,
    message: '加载中',
    });
  getCompletedById(params).then(res=>{
  toast.clear()
   if(res && res.rsCode=='AAAAAAA'){
    
    var text =res.data.workInfo.content
     text = text.replace(/<img/gi, '<img style="max-width:100%;height:auto;float:left;display:block" ')
     let imgArr=[]
      if(res.data.fileInfo.length>0){
      imgArr.push({url:res.data.fileInfo[0].filePath})
     }
    
     this.title=res.data.workInfo.title
      this.content=text
      this.commitContent=res.data.workInfo.commitContent
      // this.filePath=res.data.fileInfo[0].filePath
      this.reviewContent=res.data.workInfo.reviewContent
      this.reviewTime=res.data.workInfo.reviewTime
      this.reviewUserName=res.data.workInfo.reviewUserName
      this.fileList1=imgArr
     
     //console.log(this.fileList1)
   }else{
    this.$toast(res.rsMsg||'请求失败');
   }
  })
},
// 组件方法 获取 流
      async afterRead(file) {
      // console.log(file);
      // console.log(file.file);
      this.files.name = file.file.name; // 获取文件名
      this.files.type = file.file.type; // 获取类型
      this.picValue = file.file; // 文件流
      this.imgPreview(this.picValue);
      },
      // 处理图片
      imgPreview(file) {
      let self = this;
      let Orientation;
      // 看支持不支持FileReader
      if (!file || !window.FileReader) return;
      if (/^image/.test(file.type)) {
      // 创建一个reader
      let reader = new FileReader();
      // 将图片2将转成 base64 格式
      reader.readAsDataURL(file);
      // 读取成功后的回调
      reader.onloadend = function () {
      // console.log(this.result);
      let result = this.result;
      let img = new Image();
      img.src = result;
      //判断图片是否大于1000K,是就直接上传，反之压缩图片
      if (this.result.length <= 1000 * 1024) {
      self.homeWorkImg = this.result;
      self.postImg(file);
      } else {
      img.onload = function () {
      let data = self.compress(img, Orientation);
      self.homeWorkImg = data;
      self.postImg(file);
      };
      }
      };
      }
      },
      // 压缩图片
      compress(img, Orientation) {
      let canvas = document.createElement("canvas");
      let ctx = canvas.getContext("2d");
      //瓦片canvas
      let tCanvas = document.createElement("canvas");
      let tctx = tCanvas.getContext("2d");
      // let initSize = img.src.length;
      let width = img.width;
      let height = img.height;
      //如果图片大于四百万像素，计算压缩比并将大小压至400万以下
      let ratio;
      if ((ratio = (width * height) / 4000000) > 1) {
      // console.log("大于400万像素");
      ratio = Math.sqrt(ratio);
      width /= ratio;
      height /= ratio;
      } else {
      ratio = 1;
      }
      canvas.width = width;
      canvas.height = height;
      // 铺底色
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      //如果图片像素大于100万则使用瓦片绘制
      let count;
      if ((count = (width * height) / 1000000) > 1) {
      // console.log("超过100W像素");
      count = ~~(Math.sqrt(count) + 1); //计算要分成多少块瓦片
      // 计算每块瓦片的宽和高
      let nw = ~~(width / count);
      let nh = ~~(height / count);
      tCanvas.width = nw;
      tCanvas.height = nh;
      for (let i = 0; i < count; i++) {
        for (let j = 0; j < count; j++) {
            tctx.drawImage(img, i * nw * ratio, j * nh * ratio, nw * ratio, nh * ratio, 0, 0, nw, nh);
            ctx.drawImage(tCanvas, i * nw, j * nh, nw, nh);
            }
        }
      } else {
        ctx.drawImage(img, 0, 0, width, height);
      }
        //进行最小压缩
        let ndata = canvas.toDataURL("image/jpeg", 0.1);
        tCanvas.width = tCanvas.height = canvas.width = canvas.height = 0;
        return ndata;
      },
      //将base64转换为文件
      dataURLtoFile(dataurl) {
      var arr = dataurl.split(","),
      bstr = atob(arr[1]),
      n = bstr.length,
      u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      return new File([u8arr], this.files.name, {
        type: this.files.type
      });
      },
    postImg() {

      // 此时可以自行将文件上传至服务器
      //console.log(file.file);
   let file = this.dataURLtoFile(this.homeWorkImg);
    let formData = new window.FormData();

    formData.append("file", file);
    formData.append("extId",this.$store.state.user.userInfo.schoolId)
       formData.append("token",this.$store.state.user.token)
       formData.append("customerId",this.$store.state.user.userInfo.customerId)
      uploadFile(formData).then(res => {
          
        if (res&&res.rsCode=== 'AAAAAAA') {
          const fileList = []
           for(let i in res.data){
             fileList.push({ ...file, url: res.data[i].filePath,fileId:res.data[i].fileId });
          }
         
          this.fileList=fileList;
        //  console.log("new",this.fileList)
        }else{
         this.$toast(res.rsMsg||'请求失败');
        }
      });
    },

  //提交作业
  updateStudentData(){
    console.log(this.fileList)
    let arr=[]
    if(this.fileList.length!=0){
      arr.push(this.fileList[0].fileId)
    }else if(!this.estimate&&this.fileList.length==0){
   
      this.$toast('请填写答案或上传图片');
      return
    }
    var params = {
      stuHomeworkId:this.stuHomeworkId,
      commitContent:this.estimate,
      fileIdList:arr,
      customerId:this.$store.state.user.userInfo.customerId
    }
     const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
    updateStudentData(params).then(res=>{
     // console.log(res)
     toast.clear()
     if(res && res.rsCode=='AAAAAAA'){
     this.$toast('提交成功');
     this.$router.go(-1)
     
     }else{
     this.$toast(res.rsMsg||'请求失败');
     }
    })
  },
  }
}
</script>
<style scoped lang="less">
.workBox{
  padding: 16px;
}
.box{
  background-color: #fff;
  border-radius: 3px;
  margin-bottom: 12px;
}
.workBox .titleBox{
  padding: 0 16px;
}
.workBox .title{
  color: #5B6066;
  font-size: 16px;
  font-weight:500;
  line-height: 40px;  
}
.workBox .verticalLine{
  float: left;
  height: 15px;
  width: 4px;
  background-color: #8c10c1;
  margin: 12px 8px 0 0;
}
.box .content{
  padding:0 16px 16px 24px;
  font-size:15px;
  word-break:break-all;
}
.box .van-field--min-height .van-field__control{
    height: 80px!important;
}
.box .van-field-class{
    height: 100px; background-color: #F4F5F7;font-size:15px;border-radius:3px;
  
  color:#5B6066;
}
.box .uploaderBox{
  margin-top: 12px;
}
.box .van-uploader__prediv{
margin:0 11px 8px 0;
}
.user{
  min-height: 20px;
  padding: 10px 16px 10px 24px;
  border-top:1px solid #F4F5F7;
}
.user .name{
  color: #FF7226;
  font-size:15px;
  line-height: 20px;
  margin-right: 12px;
  display: inline-block;
}
 .user .date{
  color: #B5B5B5;
  font-size:12px;
  line-height: 20px;
  display: inline-block;
}
.conBox /deep/ *{
    padding: 0;
    margin: 0;
    word-break:break-all;
}
</style>