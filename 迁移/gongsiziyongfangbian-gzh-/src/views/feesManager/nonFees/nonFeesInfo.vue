
<template>
  <div class="wrap">
    <div class="line"></div>
    <van-cell title="缴款码" value />
    <van-cell title="执收单位编码" value />
    <van-cell title="执收单位名称" value />
    <van-cell title="缴款人名称" value />
    <van-cell title="缴款书金额" value />
    <van-cell title="滞纳金" value />
    <van-cell title="缴款金额合计" value />
    <van-cell title="缴款状态" value />

    <div class="btn-wrap">
      <van-button type="primary" block round @click="pay">缴 费</van-button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {};
  },
  components: {},
  computed: {},
  mounted() {},
  methods: {
      pay(){
          
      }
  }
};
</script>
<style scoped lang="less">
.wrap {
  background: #fff;
  min-height: 100%;
}
.line {
  height: 10px;
  background: #f4f5f7;
}
.btn-wrap {
  width: 100%;
  box-sizing: border-box;
  padding: 0 15px;
  margin-top: 40px;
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
.van-cell__value {
      min-width: 65%;
      span {
        display: inline-block;
        text-align: left;
        word-break: break-all;
      }
    }
.van-button__text{
  font-size: 18px;
}
</style>