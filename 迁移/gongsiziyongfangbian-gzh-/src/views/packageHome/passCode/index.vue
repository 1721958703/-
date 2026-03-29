<template>
  <div>
    <div class="top-bg"></div>
    <div class="line"></div>
    <div class="bar-wrap">
      <div class="bar-big">
        <div class="bar-fonts" data-type="Bar">
          <div v-if="!showNum" class="color-y"></div>
          <div v-else>{{code}}</div>
        </div>
        <div :class="aniQr?'qr-img-wrap animate-img':'qr-img-wrap'" data-type="qr">
          <div :class="aniQr?'i a':'i'" ref="qrcode"></div>
        </div>
        <div class="name-wrap">{{userInfo.name}}</div>
        <div class="tip">请在门禁设备前出示二维码，即可扫码进入</div>
      </div>
    </div>
  </div>
</template>

<script>
import QRCode from 'qrcodejs2'   //二维码
import {getWgOwnerQrc} from '@/API/packageHome/passCode'
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'

export default {
  data() {
    return {
      code: "", // 转换成条形码、二维码的数字
      showNum: false,
      aniBar: false,
      aniQr: false,

      allowd: true
    };
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    }
  },
  mounted() {
    this.getQrCode();
  },
  methods: {
    getQrCode() {
      const toast = this.$toast.loading({
          duration: 0, // 持续展示 toast
          forbidClick: true,
          message: '加载中',
        });
      var params = {
        orgId: this.userInfo.schoolId,//71
        customerId:this.userInfo.customerId,
        accId: this.userInfo.customerId//599
      };
      var rand = getUUID()
      var newParams = getEncryptData(params , rand)
      getWgOwnerQrc(newParams).then(data => {
        toast.clear();
        if (data && data.rsCode == "AAAAAAA") {
          this.code = data.qrCode
          this.initQr(); //生成二维码
        } else {
          this.$toast(data.rsMsg||'请求失败')
        }
      });
    },
    initQr() {
      const code = this.code;
      var qrdom = this.$refs['qrcode']
      new QRCode(qrdom, {
                    text: code,
                    width: 185,
                    height: 185,
                    colorDark: "#333333", //二维码颜色
                    colorLight: "#ffffff", //二维码背景色
                    correctLevel: QRCode.CorrectLevel.L//容错率，L/M/H
                })
    }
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
  display: none;
}
.line {
  height: 20px;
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
}
.qr-img-wrap {
  background-color: #fff;
  padding-top: 10px;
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
  padding-bottom: 80px;
  background-color: #fff;
  border-radius: 3px;
}
.bar-fonts {
  height: 44px;
  /* background:rgba(244,245,247,1); */
  background-color: #fff;
  border-radius: 2px 2px 0px 0px;
  text-align: center;
  font-size: 14px;
  font-weight: 400;
  line-height: 44px;
  display: none;
}
.color-y {
  color: rgba(255, 159, 0, 1);
}
.tip {
  font-size: 12px;
  font-weight: 400;
  color: rgba(181, 181, 181, 1);
  line-height: 12px;
  margin-top: 58px;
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
.name-wrap {
  text-align: center;
  color: #666;
}
</style>