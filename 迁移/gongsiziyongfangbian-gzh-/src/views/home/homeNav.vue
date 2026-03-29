<template>
  <div class="navbox">
    <div class="nav" v-for="item in newList" :key="item.functionCode" @click="goUrl(item.url)">
      <van-image fit="cover" :width="item.width" :height="item.height" class="img" :src="item.src" />
      <span class="iconName">{{item.text}}</span>
    </div>
    <!-- <div class="nav" @click="transferList">
		<van-image fit="cover" width="27" height="20" class="img" :src="require('@/assets/images/transactionDetail.png')"/>
		<span class="iconName">交易明细</span>
	</div>
	<div class="nav" @click="changPwd">
		<van-image fit="cover" width="20" height="24" class="img" :src="require('@/assets/images/home_rePass.png')"/>
		<span class="iconName">修改密码</span>
	</div>
	<div class="nav" @click='changeLimit'>
		<van-image fit="cover" width="24" height="24" class="img" :src="require('@/assets/images/home_xiane.png')"/>
		<span class="iconName">修改限额</span>
	</div>
	<div class="nav" @click="cancelLoss">
		<van-image fit="cover" width="27" height="20" class="img" :src="require('@/assets/images/home_jiechu.png')"/>
		<span class="iconName">解除挂失</span>
	</div>
	<div class="nav" @click="shop">
		<van-image fit="cover" width="25" height="25" class="img" :src="require('@/assets/images/home_dingcan.png')"/>
		<span class="iconName">订餐管理</span>
	</div>
	<div class="nav" @click="fees">
		<van-image fit="cover" width="25" height="25" class="img" :src="require('@/assets/images/fees.png')"/>
		<span class="iconName">缴费管理</span>
	</div>
  <div class="nav" @click="noFees">
		<van-image fit="cover" width="25" height="25" class="img" :src="require('@/assets/images/noFees.png')"/>
		<span class="iconName">非税缴费</span>
	</div>
  <div class="nav nav-passcode" @click="passCode">
		<van-image fit="cover" width="25" height="25" class="img" :src="require('@/assets/images/passCode.png')"/>
		<span class="iconName">通行码</span>
    </div>-->
  </div>
</template>
<script>
export default {
  data() {
    return {
      list: [
        {
          height: 23,
          width: 23,
          src: require("@/assets/images/home_zhuanzhang.png"),
          text: "账户转账",
          url: "packageHome/transfer",
          functionCode: "ZHZZ"
        },
        {
          height: 20,
          width: 27,
          src: require("@/assets/images/transactionDetail.png"),
          text: "交易明细",
          url: "packageHome/transferList",
          functionCode: "JYMX"
        },
        {
          height: 24,
          width: 20,
          src: require("@/assets/images/home_rePass.png"),
          text: "修改密码",
          url: "buyPassword",
          functionCode: "XGMM"
        },
        {
          height: 24,
          width: 24,
          src: require("@/assets/images/home_xiane.png"),
          text: "修改限额",
          url: "packageHome/changeLimit",
          functionCode: "XGXE"
        },
        {
          height: 20,
          width: 27,
          src: require("@/assets/images/home_jiechu.png"),
          text: "解除挂失",
          url: "packageHome/cancelLoss",
          functionCode: "JCGS"
        },
        {
          height: 25,
          width: 25,
          src: require("@/assets/images/home_dingcan.png"),
          text: "订餐管理",
          url: "packageMall/home",
          functionCode: "DCGL"
        },
        {
          height: 25,
          width: 25,
          src: require("@/assets/images/fees.png"),
          text: "缴费管理",
          url: "feesManager/feeList",
          functionCode: "JFGL"
        },
        {
          height: 27,
          width: 27,
          src: require("@/assets/images/noFees.png"),
          text: "非税缴费",
          url: "feesManager/nonFees/msgCheck",
          functionCode: "FSJS"
        },
        {
          height: 26,
          width: 26,
          src: require("@/assets/images/passCode.png"),
          text: "通行码",
          url: "packageHome/passCode",
          functionCode: "TXM"
        }
      ]
    };
  },
  props: {
    homeList: {
      type: Array,
      default: () => {
        return [];
      }
    }
  },
  components: {},
  computed: {
    newList() {
      var homeList = [];
      var newList = [];
      //接口数据
      homeList = this.homeList.filter(item => {
        return item.state == 0;
      });
      homeList.forEach(item => {
        //list为自定义数据
        this.list.forEach(i => {
          if (item.functionCode == i.functionCode) {
            i.text = item.functionName; //文字为接口文字
            // i.src = item.pictureUrl || i.src; //接口有图片路径则使用接口地址
            newList.push(i);
          }
        });
      });
      return newList
    }
  },
  activated() {
    // this.getMenuPageSetList();
  },
  mounted() {
    // this.getMenuPageSetList();
  },
  methods: {
    //获取主页配置
    getMenuPageSetList() {
      // console.log(this.newList,"newList")
    },
    goUrl(url) {
      this.$router.push({
        name: url
      });
    }
  }
};
</script>
<style scoped lang="less">
.navbox {
  min-height: 40px;
  background-color: #fff;
  margin: -31px 16px 12px;
  border-radius: 3px;
  padding-top: 20px;
}
.nav {
  width: 20%;
  min-height: 47px;
  display: inline-block;
  text-align: center;
  margin-bottom: 20px;
}
.navbox .nav .iconName {
  display: block;
  text-align: center;
  font-size: 12px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: rgba(32, 36, 42, 1);
  line-height: 12px;
  margin-top: 7px;
}
.nav-passcode {
  position: relative;
  top: -1px;
}
</style>