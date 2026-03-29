<template>
  <div class="transfer-wrap">
    <div class="head">
      <div class="line"></div>
      <van-field label="对方账号" clearable v-model="value" placeholder="请输入手机号或客户号" :border="false" />
      <!-- <van-field type='textarea' readonly clearable custom-style='background:#f4f5f7;' autosize model:value="{{ remark }}" placeholder="转账提示消息" border="{{ false }}" /> -->
      <div>
        <div class="btn-wrap">
          <van-button :disabled="!value" @click="getUserInfoByCode" round block type="primary">下一步</van-button>
        </div>
      </div>
    </div>
    <div class="title">最近</div>
    <div
      class="per-wrap"
      v-for="(item , index) in personList"
      :key="index"
      data-item="item"
      @click="checkPerson(item)"
    >
      <div class="left">
        <van-image round width="40px" height="40px" :src="item.appPhotoPath||head" />
      </div>
      <div class="right">
        <div class="inner-wrap">
          <div class="name">
            <div class="his-name">{{item.opCustName}}</div>
            <div class="his-phone" v-if="item.mobile">{{item.mobile}}</div>
          </div>
          <div class="phone">{{item.mobile || item.customerCode}}</div>
        </div>
      </div>
    </div>

    <personList :show.sync="show" :list='serchList' @selectPerson="selectPerson" />
  </div>
</template>

<script>
import {
  queryAcctInfo4Transfer,
  getQueryTransferList
} from "@/API/packageHome/transfer";
import {
  getUUID,
  getEncryptData,
  getDecryptData,
  getSimpDecryptData
} from "@/utils/index";
import personList from "./personList";

export default {
  data() {
    return {
      show: false,
      value: "", //客户号 或手机号
      remark: "", //备注

      checkItem: "",
      head: require("@/assets/packageHome/head.png"),
      personList: [], //历史人

      serchList:[], //查询列表
    };
  },
  components: { personList },
  computed: {
    userInfo() {
      return this.$store.state.user.userInfo;
    }
  },
  mounted() {
    this.getPersonList();
  },
  methods: {
    //获取历史人
    getPersonList() {
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: "加载中"
      });
      var params = {
        accId: this.userInfo.customerId,
        customerId: this.$store.state.user.userInfo.customerId,
        orgId: this.userInfo.schoolId,
        pageSize: "10",
        pageIndex: "0"
      };
      this.rand = getUUID();
      var newParams = getEncryptData(params, this.rand);
      getQueryTransferList(newParams).then(data => {
        toast.clear();
        if (data && data.rsCode == "AAAAAAA") {
          var list = getSimpDecryptData(data.data);
          this.personList = list;
        } else {
          this.$toast(data.rsMsg || "获取历史转账记录失败");
        }
      });
    },
    checkPerson(item) {
      var item = item;
      var mobile = item.mobile;
      var customerCode = item.customerCode;
      var value = customerCode || mobile;
      if (value) {
        this.value = value;
        this.getUserInfoByCode();
      }
    },
    //点击下一步
    getUserInfoByCode() {
      var userInfo = this.userInfo;
      var val = this.value;
      var mobile = "";
      var custCode = "";
      var phoneReg = /^1[3456789]\d{9}$/gi; //手机号正则
      if (val.length == 11 && phoneReg.test(val)) {
        mobile = val;
      } else {
        custCode = val;
      }
      var params = {
        orgId: userInfo.schoolId,
        customerId: this.$store.state.user.userInfo.customerId,
        mobile,
        custCode
      };
      this.rand = getUUID();
      var newParams = getEncryptData(params, this.rand);
      const toast = this.$toast.loading({
        duration: 0, // 持续展示 toast
        forbidClick: true,
        message: "加载中"
      });
      queryAcctInfo4Transfer(newParams).then(data => {
        if (data && data.rsCode == "AAAAAAA") {
          toast.clear();
          var list = data.data;
          list = list.filter(item => {
            //排除自身
            return item.custId != userInfo.customerId;
          });
          if (list.length > 1) {
            this.serchList = list;
            this.show = true;
            return;
          }
          //一条数据时  直接跳转
          if (list.length == 1) {
             this.selectPerson(list[0])
          }else{
            this.$toast("未查询出可用账户");
          }
        } else {
          this.$toast(data.rsMsg || "请求失败");
        }
      });
    },

    //选中列表的人
    selectPerson(item) {
      var recCustomerId = item.custId;
      var recCustName = item.custName;
      var recImg = item.appPhotoPath || "";
      this.$router.push({
        name: "packageHome/transferMoney",
        query: {
          recCustomerId: recCustomerId,
          recCustName: recCustName,
          recImg: recImg
        }
      });
    }
  }
};
</script>

<style scoped>
.transfer-wrap {
  min-height: 100%;
  background-color: #fff;
}
.head {
  position: sticky;
  top: 0;
  z-index: 1;
}
.line {
  height: 10px;
  background: rgba(244, 245, 247, 1);
}
.btn-wrap {
  background: #f4f5f7;
  box-sizing: border-box;
  padding: 20px 20px 30px 20px;
}
.title {
  height: 50px;
  box-sizing: border-box;
  padding: 0 16px;
  line-height: 50px;
  font-size: 18px;
  font-weight: 500;
  color: rgba(32, 36, 42, 1);
  position: relative;
}
.title::after {
  content: "";
  display: block;
  position: absolute;
  width: 100%;
  left: 0;
  bottom: 0;
  border-top: solid 1px rgb(216, 215, 215);
  transform: scaleY(0.5);
}
/* 用户列表开始  */
.per-wrap {
  display: flex;
  box-sizing: border-box;
  align-items: center;
  padding: 0 0 0 16px;
  height: 80px;
}
.per-wrap:active {
  background: #eaeaea;
}
.left {
  width: 40px;
  height: 40px;
}
.right {
  position: relative;
  height: 100%;
  padding-left: 16px;
  padding-right: 16px;
  display: flex;
  align-items: center;
  flex: 1;
  text-align: left;
  box-sizing: border-box;
  overflow: hidden;
}
.inner-wrap {
  width: 100%;
}
.name {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 16px;
  color: rgba(32, 36, 42, 1);
}
.phone {
  font-size: 14px;
  color: rgba(91, 96, 102, 1);
  margin-top: 4px;
}
.right:after {
  content: "";
  display: block;
  position: absolute;
  width: 100%;
  left: 16px;
  bottom: 0;
  border-top: solid 1px rgb(216, 215, 215);
  transform: scaleY(0.5);
}

.his-phone {
  display: inline-block;
  margin-left: 20px;
}
.his-name {
  display: inline-block;
  min-width: 65px;
}
</style>