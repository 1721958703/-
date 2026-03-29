<template>
  <div>
    <div class="top-bg"></div>
    <div class="line"></div>
    <div class="bar-wrap">
      <div class="bar-big">
        <div class="bar-fonts" data-type="Bar" @click="scaleImg('Bar')">
          <div v-if="!showNum" class="color-y">点击可查看付款码数字</div>
          <div v-else>{{code}}</div>
        </div>
        <div
          :class="aniBar?'bar-img-wrap animate-img':'bar-img-wrap'"
          data-type="Bar"
          @click="scaleImg('Bar')"
        >
          <div :class='aniBar?"a tr":"tr"'>
            <div class="nar-num" v-if="aniBar">{{code}}</div>
            <img class="t" ref="barcode" />
          </div>
        </div>
        <div
          :class="aniQr?'qr-img-wrap animate-img':'qr-img-wrap'"
          data-type="qr"
          @click="scaleImg('qr')"
        >
          <div :class='aniQr?"i a":"i"' ref="qrcode" ></div>
        </div>
        <div class="tip">付款码每分钟更新，请当面使用勿泄漏</div>
      </div>
    </div>
  </div>
</template>

<script>
import JsBarcode from 'jsbarcode' //条形码
import QRCode from 'qrcodejs2'   //二维码
import {userPayCodeAdd,findqrcbycode} from '@/API/packageHome/qrCode'
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
export default {
  data() {
    return {
      code: "", // 转换成条形码、二维码的数字
      showNum: false,
      aniBar: false,
      aniQr: false,

      allowd: true,
      outTimes: 60, //秒

      urlBase: 'packageHome/scanSuccess'
    }
  },
  computed:{
      userInfo(){
          return this.$store.state.user.userInfo
      }
  },
  mounted() {
      this.getQrCode()
  },
  methods: {
 //获取二维码
  getQrCode(){
     const toast = this.$toast.loading({
          duration: 0, // 持续展示 toast
          forbidClick: true,
          message: '加载中',
        });

    var params = {
      accId:this.userInfo.customerId,//持码人用标识（客户号）
      customerId:this.$store.state.user.userInfo.customerId,
      qrIndex:1 , //二维码序号
    }
    this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
    userPayCodeAdd(newParams).then(data=>{
      toast.clear();
      if(data&&data.rsCode=='AAAAAAA'){
        var resData = data.data
        resData = getSimpDecryptData(resData)
        var invalidTime = resData.invalidTime || 1
        var item = resData.codeList[0] || {}
        var code = item.qrcode
        this.code = code
        this.outTimes = invalidTime * 60 // 超时秒
        this.initQr() //生成二维码
        this.getQrState() //轮询超时时间
      }else{
        this.$toast(data.rsMsg||'请求失败')
      }
    })
  },
    initQr(){
        const code = this.code;
        var bardom = this.$refs['barcode']
        var qrdom = this.$refs['qrcode']
        JsBarcode(bardom, "Smallest width",{
	         format: "CODE128",
	         text:code,//条形码值值
	         displayValue: false,
	         margin:0,
       }) 
       new QRCode(qrdom, {
                    text: code,
                    width: 185,
                    height: 185,
                    colorDark: "#333333", //二维码颜色
                    colorLight: "#ffffff", //二维码背景色
                    correctLevel: QRCode.CorrectLevel.L//容错率，L/M/H
                })
  },
   showNumHand(){
    var showNum = this.showNum
    this.showNum = !showNum
  },
  //点击放大二维码
  scaleImg(e){
    var type = e
    var dataQr = this.aniQr
    var dataBar = this.aniBar
    if(dataQr||dataBar|| !this.code){
        this.onClose()
        return
    }
    var aniBar = false
    var aniQr = false
    if(type == 'qr'){
      aniQr = true
    }else{
      aniBar = true
    }
    this.aniQr = aniQr
    this.aniBar = aniBar
  },
  onClose(){
    this.aniBar = false
    this.aniQr = false
  },
   //轮询付款码状态
  getQrState() {
    if (!this.allowd) {
      return
    }
    var userInfo = this.userInfo
    var params = {
      appLibId:userInfo.customerId,
      customerId:this.$store.state.user.userInfo.customerId,
      topic:'qrc/userpay/' + userInfo.customerId
    }
     var rand = getUUID()
    var newParams = getEncryptData(params, rand)
    findqrcbycode(newParams).then(res => {
      if (!this.allowd) { return }
      if(!res || res.rsCode!='AAAAAAA'){
        this.waitPay(res)
        return
      }
        //扫码成功 status 3成功  4 失败
        var status = res.status
        if(status == '4'){
            // 接口失败
            var urlBase=this.urlBase
            this.$router.replace({
              name:urlBase,
              query:{
                status:1,
                errMsg:'',
              },
            })
            return
        }
        if (status == '3') {
          this.paySuccess(res)
          return;
        }

    })
  },
 //可用
  waitPay(res){
    var urlBase=this.urlBase
    var outTimes = this.outTimes
    outTimes--
    this.outTimes--
    if (outTimes < 0) {
      //过期
      this.$router.replace({
        name:urlBase,
        query:{
          status:1,
          errMsg:'二维码过期',
        }
         
      })
      return
    }
    setTimeout(() => {
      this.getQrState()
    }, 1000)
  },
 //已使用 支付成功
  paySuccess(res){
     //oriAmount 实付
      var urlBase=this.urlBase
         this.$router.replace({
           name:urlBase,
           query:{
             status:0,
            merName:res.payeeName,
            amount:res.amount,
            oriAmount:res.oriAmount,
            merImg:res.merImg||'',
           }

         })
  },



  },
  destroyed(){
    this.allowd=false
  }
};
</script>

<style scoped>
.top-bg {
  background-color: #cb7be1;
  height: 140px;
  position: absolute;
  top: 0;
  width: 100%;
  left: 0;
}
img{
  border: none;
  outline: none;
}
.line {
  height: 40px;
}
.bar-wrap {
  padding: 0 16px;
  position: relative;
  z-index: 1;
  width: 100%;
  box-sizing: border-box;
}
.bar-img-wrap {
  background-color: #fff;
}
.tr {
  transition: 0.5s;
  box-sizing: border-box;
  padding: 0 20px;
}
.qr-img-wrap {
  background-color: #fff;
}
.animate-img {
  width: 100%;
  height: 100%;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-around;
  transition: 0.2s;
}
.bar-big {
  padding-bottom: 40px;
  background-color: #fff;
  border-radius: 3px;
}
.bar-fonts {
  height: 44px;
  background: rgba(244, 245, 247, 1);
  border-radius: 2px 2px 0px 0px;
  text-align: center;
  font-size: 14px;
  font-weight: 400;
  line-height: 44px;
}
.color-y {
  color: rgba(255, 159, 0, 1);
}
.tip {
  font-size: 12px;
  font-weight: 400;
  color: rgba(181, 181, 181, 1);
  line-height: 12px;
  margin-top: 28px;
  text-align: center;
}

.t {
  width: 100%;
  height: 80px;
  margin: 20px auto;
  transition: 0.5s;
}

.i {
  width: 185px;
  height: 185px;
  margin: 33px auto;
  display: block;
  margin-top: 0;
  transition: 0.5s;
}
.a {
  transition: 0.5s;
  transform-origin: 50% 50%;
  position: relative;
  transform: scale(1.2) rotate(90deg);
  z-index: 3;
}
.nar-num {
  text-align: center;
}
</style>