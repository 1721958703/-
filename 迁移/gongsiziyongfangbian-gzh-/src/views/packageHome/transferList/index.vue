<template>
  <div class="tr-wrap">
    <div class="filter-title">
      <van-cell title="筛选" :border="false" is-link @click="showFilterHand" />
    </div>
    <!-- 列表 -->
    <van-list
      v-model="loading"
      :finished="finished"
      finished-text="没有更多了"
      :error.sync="error"
      error-text="请求失败，点击重新加载"
      @load="getCardInfoList"
    >
      <data-item v-for="item in dataList" :key="item.TRADENO" :data="item" />
    </van-list>

    <!-- 过滤条件 -->
    <filter-item
      :showFilter="showFilter"
      :accountTypeList="accountTypeList"
      :consumTypeList="consumTypeList"
      @confirm="getFilter"
      @close="hideFilterHand"
    />
  </div>
</template>

<script>
import {
  queryTranList,
  queryTranTypeList,
  getOrgWallet
} from "@/API/packageHome/transferList";
import filterItem from "./filter-item";
import dataItem from "./data-item";
import {getUUID,getEncryptData,getDecryptData,getSimpDecryptData} from '@/utils/index'
export default {
  name:'transferList',
  data() {
    return {
      showFilter: false, //显示过滤条件
      loading: true, //初始需为true 因为第一次需由其他触发
      error: false,
      finished: false,
      currentPage: 1,
      pageSize: 10,
      tranmonth: "", //临时使用的 保存当前月
      weekMap: {
        0: "周日",
        1: "周一",
        2: "周二",
        3: "周三",
        4: "周四",
        5: "周五",
        6: "周六"
      },
      //过滤条件
      filterMap: {
        accountType: "", //账户类型
        consumType: "", //消费类型
        startTime: "",
        endTime: "" //过滤的结束时间
      },
      accountTypeList: [],
      accountTypeMap: "",
      consumTypeList: [], //消费类型
      consumTypeMap: "", //消费类型map
      dataList: []
    };
  },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    }
  },
  components: { filterItem, dataItem },
  beforeRouteEnter(to,from,next){
    var fromRouteName = from.name
    next(vm=>{
      //不是交易详情返回  则触发查询
      if(fromRouteName!='packageHome/transferInfo'){
        vm.tranmonth = ''
        vm.currentPage = 1
        //初始化账户类型map
        vm.initAccountType();
      }
    })
  },
  activated() {
    
  },
  methods: {
    //初始化 账户类型map
    initAccountType() {
      var userInfo = this.userInfo;
      var params = {
        state: "",
        orgId: userInfo.schoolId,
        pageNo: "1",
        pageSize: "100",
        ocsOrgId:userInfo.schoolId,
        ocsClientId:'0',
        ocsOperatorId:userInfo.customerId,
        customerId:this.$store.state.user.userInfo.customerId
      };
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: "加载中"
      });
          var rand = getUUID()
    var newParams = getEncryptData(params, rand)
      getOrgWallet(newParams).then(res => {
        toast.clear();
        //获取消费类型列表
        this.initConsumType();
        if (res && res.rsCode == "AAAAAAA") {
           var list  = getSimpDecryptData(res.list)
          var useList = [
            { defCode: "", defName: "全部", defStatus: 0 },
            { defCode: "00", defName: "现金账户", defStatus: 0 },
            ...list
          ];
          var map = {};
          var accList = [];
          useList.forEach(item => {
            var newItem = {
              accountType: item.defCode,
              accountName: item.defName
            };
            if (item.defStatus == "0") {
              accList.push(newItem);
            }
            map[item.defCode] = item.defName;
          });
          this.accountTypeMap = map;
          this.accountTypeList = accList;
        } else {
          this.$toast(res.rsMsg || "请求失败");
        }
      });
    },
    //获取消费类型
    initConsumType() {
      var params = {
        command: "02",
        customerId:this.$store.state.user.userInfo.customerId
      };
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: "加载中"
      });
          var rand = getUUID()
    var newParams = getEncryptData(params, rand)
      queryTranTypeList(newParams).then(res => {
        toast.clear();
        if (res && res.rsCode == "AAAAAAA") {
           var consumTypeList =getSimpDecryptData(res.list)
          consumTypeList = [
            { tranTypeId: "", tranTypeName: "全部" },
            ...consumTypeList
          ];
          var consumTypeMap = {};
          consumTypeList.forEach((item, index) => {
            item.index = 100 + index;
            if (item.tranTypeId === "") {
              item.index = 0; //全部
            }
            if (item.tranTypeId == 91) {
              item.tranTypeName = "开户充值";
              item.index = 1;
            }
            if (item.tranTypeId === 0) {
              item.tranTypeName = "现金账户充值";
            }
            if (item.tranTypeId == 90) {
              item.tranTypeName = "销户退余额";
              item.index = 200;
            }
            if (item.tranTypeId == 30) {
              item.tranTypeName = "在线充值";
            }
            consumTypeMap[item.tranTypeId] = item.tranTypeName;
          });
          consumTypeList = consumTypeList.sort((a, b) => {
            return a.index - b.index;
          });
          this.consumTypeList = consumTypeList;
          this.consumTypeMap = consumTypeMap;
          //获取列表
          this.getCardInfoList();
        } else {
          this.$toast(res.rsMsg || "请求失败");
        }
      });
    },
    // getInfoTest(){
    //   var list= [
    //     {
    //       "ACCOUNTTYPE":"00",
    //       "TRAMOUNTORI":0,
    //       "TRDATE":"2020-08-21 17:16:45",
    //       "TRAMOUNT":100000,
    //       "TRADENO":"020200821171645797",
    //       "TRTYPE":0,
    //       "TRAFTERAMOUNT":100000,
    //       "ENTERDATE":"2020-08-21 17:16:45",
    //       "CARDNO":"20200102"
    //     }
    //   ]
    // },

    //打开关闭筛选
    showFilterHand() {
      this.showFilter = true;
    },
    hideFilterHand() {
      this.showFilter = false;
    },
    //获取过滤条件的回调
    getFilter(e) {
      var filterMap = e; // e.detail
      this.filterMap = filterMap;
      this.currentPage = 1;
      this.tranmonth=''
      //查询详情
      this.getCardInfoList();
    },
    //获取卡的详情列表
    getCardInfoList() {
      var userInfo = this.userInfo;
      var filterMap = this.filterMap;
      var params = {
        CARNO: "",
        ORGID: userInfo.schoolId,
        ACCID: userInfo.customerId,
        STARTTIME: filterMap.startTime, //开始时间
        ENDTIME: filterMap.endTime, //结束时间
        ACCTTYPE: filterMap.accountType, //账户类型
        TRTYPE: filterMap.consumType, // 消费类型
        CURRENTPAGENO: this.currentPage,
        PAGESIZE: this.pageSize,
        customerId:this.$store.state.user.userInfo.customerId

        // TRCATE: "1"
      };
      this.finished = false;
      this.error = false;
      this.loading = true;
      var page = this.currentPage;
      var dataList = this.dataList;
      this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
      queryTranList(newParams).then(data => {
        if (data && data.rsCode == "AAAAAAA") {
           var list = getSimpDecryptData(data.data)
          var finished = false;
          if (list.length < this.pageSize) {
            finished = true;
          }
          var dataMounth = this.tranmonth;
          list.forEach(item => {
            //  修改 正负
            this.resetNum(item);
            item.newTRDATE = this.datetoweek(item.trDate); // 头部月份结束 //星期
            item.newYear = this.getYear(item.trDate); //年月份
            item.newTimes = this.getTimes(item.trDate); //具体小时 时间
            item.newTrtype = this.trtype(item); //类型
            item.accountType = this.resetCardTypeName(item); // 新增账户类型 微信 钱包等
            var itemMounth = this.getmonth(item.trDate); // 头部月份开始
            if (dataMounth != itemMounth) {
              dataMounth = itemMounth;
              item.sign = 1;
              item.tranmonth = itemMounth;
            }
          });
          if (page == 1) {
            dataList = list;
          } else {
            dataList = dataList.concat(list);
          }
          var tranmonth = dataMounth;
          var currentPage = this.currentPage + 1;
          this.carInfoList = dataList;
          this.dataList = dataList;
          this.finished = finished;
          this.tranmonth = tranmonth;
          this.currentPage = currentPage;
        } else {
          this.loading = false;
          this.error = true;
          this.$toast(data.rsMsg || "请求失败");
        }
        this.loading = false;
      });
    },
    //ren 重置正负
    resetNum(item) {
      if (item.hasInit) {
        return;
      }
      item.hasInit = true;
      // var arr = [0, 1, 3, 10, 21, 30, 40, 52, 60, 61, 81, 90, 91, 104 ,105]
       var arr = [0,  3,4,7, 21, 30, 40, 51,52, 60, 61, 81, 90, 91, 104] //52,
      if (arr.indexOf(item.trType) > -1) {
        //取相反数
        if (item.trAmount > 0) {
          item.trAmount = -Math.abs(item.trAmount);
          item.trAmountOri = -Math.abs(item.trAmountOri);
        } else {
          item.trAmount = Math.abs(item.trAmount);
          item.trAmountOri = Math.abs(item.trAmountOri);
        }
      }
    },
    datetoweek(val) {
      var year = val.substring(0, 4) - 0;
      var month = val.substring(5, 7);
      var day = val.substring(8, 10) - 0;
      var myDate = new Date(year + "-" + month + "-" + day);
      var week = myDate.getDay();
      var weekMap = this.weekMap;
      return weekMap[week] || week;
    },
    getmonth(val) {
      return val.substring(5, 7);
    },
    getYear(val) {
      return val.substring(5, 10); //列表显示月 日
      // return val.substring(0, 10); //年 月 日
    },
    getTimes(val) {
      return val.slice(-8);
    },
    //修改账户类型 微信 钱包等
    resetCardTypeName(item) {
      var type = item.accountType;
      var map = this.accountTypeMap;
      return map[type] || type;
    },
    //消费状态
    trtype(val) {
      let trtype = val.trType;
      //   if (trtype == 11 && val.trAmount < 0) {
      //     return "消费"; //原先pos为退款
      //   } else if (trtype == 11 && val.trAmount >= 0) {
      //     return "消费";
      //   }
      // var saleMap = {
      //   0: '现金账户存款',
      //   1: '现金账户提现(线下)',
      //   2: '现金账户存款(线上)',
      //   3: '现金账户提现(线上)',
      //   4: '钱包充值',
      //   5: '钱包清零',
      //   6: '消费修正',
      //   7: '退款',
      //   10: '消费（线上）',
      //   20: '退款(线上)',
      //   30: '充值',
      //   40: '手续费',
      //   51: '转账(转入)',
      //   52: '转账(转出)',
      //   60: '积分兑换(线下)',
      //   61: '积分兑换(线上)',
      //   78: '现金账户补登',
      //   81: '现金账户余额转出',
      //   82: '现金账户余额转入',
      //   90: '现金账户销户退余额',
      //   91: '现金账户开户存款',
      //   21: '补助',
      //   103:'充值',
      //   104: '清零',
      //   105:'运费',
      //   106:'缴费',
      // }
      var saleMap = this.consumTypeMap;
      return saleMap[trtype] || trtype;
    }
  }
};
</script>

<style scoped>
.tr-wrap {
  min-height: 100%;
  background-color: #fff;
}
.filter-title {
  position: sticky;
  top: 0;
  background-color: #fff;
  z-index: 2;
}
.filter-title:after {
  content: "";
  display: block;
  width: 100%;
  height: 1px;
  background-color: #eaeaea;
  transform: scaleY(0.5);
  position: absolute;
  left: 0;
  bottom: 0;
  z-index: 1;
}
</style>