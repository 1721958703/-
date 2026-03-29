<template>
<div class="box">
<van-cell-group>
    <van-field
          v-model="message"
          placeholder="这一刻的想法……"
          type="textarea"
          maxlength="150"
          show-word-limit
          clearable
          :border="false"
          cursor-spacing="20"
          class="input-class"
         />
    </van-cell-group>
    <div class="uploaderBox">
         <van-uploader v-model="fileList" max-count="1" accept="image/*" :after-read="afterRead">
            
          </van-uploader>
    </div>
    <div class="subBtn" @click="addData">发表</div>
</div>
</template>
<script>
import {addData,uploadFile} from '@/API/home'
export default {

    data(){
        return{
            fileList: [],
            message:'',
            files: {
                name: "",
                type: ""
                },
            circleImg:''
        }
    },
    components: {
     
  },
  computed: {},
  mounted(){},
  methods:{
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
      self.circleImg = this.result;
      self.postImg(file);
      } else {
      img.onload = function () {
      let data = self.compress(img, Orientation);
      self.circleImg = data;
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
   let file = this.dataURLtoFile(this.circleImg);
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

  //发布
  addData(){
    let arr=[]
    if(this.fileList.length!=0){
      arr.push(this.fileList[0].fileId)
    }else if(!this.message&&this.fileList.length==0){
   
      this.$toast('请填写您要发布的内容或上传图片');
      return
    }
    var params = {
      "extId":this.$store.state.user.userInfo.schoolId,
      "studentId":this.$store.state.user.userInfo.studentId,
      "dataSourcesType":this.$store.state.user.userInfo.type,
      "classId":this.$store.state.user.userInfo.classId,
      "summary":this.message,
      "fileIds":arr
    }
     const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
    addData(params).then(res=>{
     // console.log(res)
     toast.clear()
     if(res && res.rsCode=='AAAAAAA'){
     this.$toast('发表成功');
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
.box{
    min-height: 100%;
    background:#fff;
}
.box .van-hairline--top-bottom:after{
  border-width: 0;
}
.box .input-class{
  min-height: 100px;
}
.box .uploaderBox{
  padding: 12px 16px;
}
.box .van-uploader__prediv{
margin:0 16px 8px 0;
}
.subBtn{
  width: 80px;
  height: 32px;
  border-radius:22px; 
  color: #fff;
  background-color: #B52AF1;
  line-height: 32px;
  text-align: center;
  margin:50px 12px 13px 0;
  float: right;
  font-size:14px;
}
</style>