<template>
  <div class="trans-item-info">
    <div class="top">
      <img class="img" :src="successImg" alt />
      <span>交易成功</span>
    </div>
    <div class="main">
      <van-cell :border="false">
        <div class="title" slot="title">实际交易金额</div>
        <div class="value">
          <price-formate :value="item.trAmount" />元
        </div>
      </van-cell>
      <van-cell v-if="item.trAmountOri" :border="false">
        <div class="title" slot="title">原始交易金额</div>
        <div class="value">
          <price-formate :value="item.trAmountOri" />元
        </div>
      </van-cell>
      <div class="line-wrap">
        <div class="line"></div>
      </div>
      <van-cell v-if="item.merchantName" :border="false">
        <div class="title" slot="title">交易商户</div>
        <div class="value">{{item.merchantName}}</div>
      </van-cell>
      <van-cell v-if="item.cardNo" :border="false">
        <div class="title" slot="title">交易卡号</div>
        <div class="value">{{item.cardNo}}</div>
      </van-cell>
      <van-cell :border="false">
        <div class="title" slot="title">交易类型</div>
        <div class="value">{{item.newTrtype}}</div>
      </van-cell>
      <van-cell :border="false">
        <div class="title" slot="title">账户类型</div>
        <div class="value">{{item.accountType}}</div>
      </van-cell>
       <van-cell v-if="item.opCustName" :border="false">
        <div class="title" slot="title">对方姓名</div>
        <div class="value">{{item.opCustName}}</div>
      </van-cell>
      <van-cell :border="false">
        <div class="title" slot="title">交易时间</div>
        <div class="value">{{item.trDate}}</div>
      </van-cell>
      <div class="line-wrap">
        <div class="line"></div>
      </div>
      <van-cell :border="false">
        <div class="title" slot="title">入账时间</div>
        <div class="value">{{item.enTerdate}}</div>
      </van-cell>
      <van-cell v-if="item.termName" :border="false">
        <div class="title" slot="title">站点名称</div>
        <div class="value">{{item.termName}}</div>
      </van-cell>
      <van-cell v-if="item.trRemark" :border="false">
        <div class="title" slot="title">备注</div>
        <div class="value">{{item.trRemark}}</div>
      </van-cell>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      item: "",
      successImg: require("@/assets/packageHome/success.png")
    };
  },
  mounted() {
    var { item } = this.$route.query;
    this.init(item);
  },
  methods: {
    init(item) {
      var data = item;
      var newItem = JSON.parse(data);
      if (newItem.trAmount) {
        newItem.trAmount = Math.abs(newItem.trAmount);
      }
      if (newItem.trAmountOri) {
        newItem.trAmountOri = Math.abs(newItem.trAmountOri);
      }
      this.item = newItem;
    }
  }
};
</script>

<style scoped>
.trans-item-info{
    min-height: 100%;
  background-color: #fff;
}
.top{
  padding-top: 30px;
  display: flex;
  justify-content: center;
  font-size: 18px;
  color: #22bd47;
  line-height: 30px;
}
  .img{
    width: 30px;
    height: 30px;
    margin-right: 6px;
  }
  .main{
    margin-top: 54px;
  }
  .title{
    font-size: 14px;
    color: #5b6066;
  }
  .value{
    font-size: 14px;
    color: #20242A;
  }
  .line-wrap{
    box-sizing: border-box;
    padding: 10px 15px;
  }
  .line{
    position: relative;
  }
  .line:after{
    position: absolute;
    box-sizing: border-box;
    content: ' ';
    pointer-events: none;
    top: -50%;
    right: -50%;
    bottom: -50%;
    left: -50%;
    border: 0 solid #e7e7e7;
    transform: scale(0.5);
    border-top-width: 1px;
  }
  .value--reset{
    font-size: 20px;
    color: #20242A;
    font-weight: bold;
  }
</style>