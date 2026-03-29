
<template>
  <!--pages/userActive/setPassword/setPassword.wxml-->
  <div class="wrap">
    <div class="my-setting-header" hover-class="my-setting-header--hover" hover-stay-time="70" >
        <div class="toux">头像</div>
        <van-uploader v-model="fileList"  accept="image/*" :after-read="afterRead" :max-count="1">
        <van-image width="40" height="40" class="headerImg" :src="headerImg|| defaultImg" />
        </van-uploader>
        <van-icon name="arrow" color="#969799" size="16px"/>
    </div>

    <div class="cellBox" style="padding-right:15px;background:#fff;">
        <van-cell title-class="titleClass" is-link title="昵称" to="/nicknameRevise" :value="nickName" />
        <van-cell is-link title-class="titleClass" title="登录密码修改" to="/passwordRevise" />
        <van-cell is-link title-class="titleClass" title="消费密码修改" to="/buyPassword" />
        <van-cell title-class="titleClass" title="姓名" :value="customerName" />
        <van-cell title-class="titleClass" title="用户状态" :value="stateValue" />
        <van-cell title-class="titleClass" title="电话" :value="telphone" />
        <van-cell title-class="titleClass" title="客户号" :value="customerCode" />
    </div>
  <div class="cellBox" style="padding-right:15px;background:#fff;margin-top:10px;">
        <van-cell title-class="titleClass" title="所属学校" :value="nodeName" />
        <van-cell v-if='userInfo.type=="15" ' title-class="titleClass"  title="所属班级" :value="currentClassName" @click='showSelectClass' is-link/>
    </div>
  
      <!-- 班级选择弹窗 -->
      <van-popup
        v-model='classVisible'
        round
        position="bottom"
        style="height: 30%"
      >
      <van-radio-group v-model='currentClassId'>
        <div class="line-cover"></div>
        <van-cell-group>
          <van-cell v-for='item in classList' :key='item.classId' :title="item.className" clickable  @click="changeClass(item)">
            <van-radio slot="right-icon" :name="item.classId" />
          </van-cell>
        </van-cell-group>
      </van-radio-group>
      </van-popup>

  </div>
</template>

<script>
import {
  queryAcctByCustNo,
  updatePhoto
} from '@/API/mySetting'
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
export default {
  data() {
    return {
      defaultImg:require('@/assets/images/head.png'),
     show: false,
     headerImg:'',
     nickName:'',
     telphone:'',
     customerName:'',
     stateValue:'',
     customerCode:'',
     nodeName:'',
    fileList: [],
    files: {

      name: "",

      type: ""

      },

      headerImage: null,

      picValue: null,

      upImgUrl:'',

      classVisible:false, //班级弹窗
      classList:[], //班级列表
      currentClassId:'', //当前班级
      currentClassName:'', 
      
    };
  },
  components: {
   
  },
  computed: {
    userInfo(){
      return this.$store.state.user.userInfo
    },
    // 0为主账户 
    isMaster() {
      return this.userInfo.masterFlag == "0";
    }
  },
  mounted() {
      var {classList,userInfo} = this.$store.state.user//班级列表
      this.classList = classList
      this.currentClassId = userInfo.classId
      this.currentClassName = userInfo.className

      this.queryAcctByCustNo()
  },
  methods: {
    //用户基本信息
  async queryAcctByCustNo(){
      var params = {
        customerCode :this.$store.state.user.userInfo.customerNo,
        customerId :this.$store.state.user.userInfo.customerId,
        orgId :this.$store.state.user.userInfo.schoolId
      }
      this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
       const res = await queryAcctByCustNo(newParams)
       if(res && res.rsCode=='AAAAAAA'){
         var resData = getSimpDecryptData(res.data)
        this.headerImg= resData.appPhotoPath
          this.nickName=resData.nickName
          this.telphone=resData.telephone
          this.stateValue=resData.stateValue
          this.customerName=resData.customerName
          this.customerCode=this.$store.state.user.userInfo.customerNo
          this.nodeName=resData.nodeName
       }else{
          this.$toast(res.rsMsg||'请求失败');
       }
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

      self.headerImage = this.result;

      self.postImg(file);

      } else {

      img.onload = function () {

      let data = self.compress(img, Orientation);

      self.headerImage = data;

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
   let file = this.dataURLtoFile(this.headerImage);
     // file.status = 'uploading';

let formData = new window.FormData();

formData.append("file", file);
     formData.append("customerId",this.$store.state.user.userInfo.customerId)
       formData.append("token",this.$store.state.user.token)
      //  this.rand = getUUID()
      // var newParams = getEncryptData(formData , this.rand)
      updatePhoto(formData).then(res => {
          
        if (res&&res.rsCode=== 'AAAAAAA') {
         //file.status = 'done';
          // alert("res",res.data)
          this.headerImg=res.data
          let { userInfo } =this.$store.state.user;
          userInfo.headerImg=res.data
          this.$store.commit('user/updateUserInfo',userInfo)
           this.$toast("头像上传成功")
        }else{
           this.$toast(res.rsMsg||'请求失败');
         //file.status = 'failed';
        }
      });
    },
    //打开班级弹窗
  showSelectClass(){
    this.classVisible = true
  },
    //选中班级
  changeClass(item){
    var {className,classId} = item
    var {userInfo} = this.$store.state.user
    userInfo.className = className
    userInfo.classId = classId
    this.$store.commit('user/updateUserInfo',userInfo)
    this.currentClassId = classId
    this.currentClassName = className
    this.classVisible = false
  
  },
  }
};
</script>
<style scoped lang="less">
/* pages/mySetting/mySetting.wxss */
.my-setting-header {
  margin: 10px 0;
  position: relative;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  padding: var(--cell-vertical-padding, 15px) var(--cell-horizontal-padding, 16px);
  font-size: var(--cell-font-size, 14px);
  line-height: var(--cell-line-height, 24px);
  color: var(--cell-text-color, #181818);
  background-color: var(--cell-background-color, #fff);
}

.my-setting-header--hover{
  background-color: #f2f3f5;
}

.my-setting-header .toux {
  -webkit-flex: 1;
  flex: 1;
  font-size:16px;
font-family:PingFangSC-Regular,PingFang SC;
color: #20242A;
}
/deep/.van-cell__title{
  font-size:16px;
font-family:PingFangSC-Regular,PingFang SC;
color: #20242A;
}
/deep/.van-cell__value{
  color: #91959A;
  font-size:15px;
  font-family:PingFangSC-Regular,PingFang SC;
}
.my-setting-header /deep/.van-image{
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
}
.my-setting-header /deep/.van-uploader__mask{
  width: 40px;
  height: 40px;
  border-radius: 50%;
}
.titleClass{
  color: #20242A;
}
.van-cell__value {
      min-width: 70%;
      span {
        display: inline-block;
        text-align: left;
        word-break: break-all;
      }
    }
.cellBox .van-cell{
  padding-right: 0;
}
.line{
  height: 10px;
  background-color: #f4f5f7;
}
.line-cover{
  height: 25px;
}
</style>