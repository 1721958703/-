

<template>
  <div class="wrap">
    <van-tabs sticky class="nav-primary" @change="change" :active="status">
      <van-tab name="1" title="待缴费"></van-tab>
      <van-tab name="2" title="已缴费"></van-tab>
    </van-tabs>
    <div class="item-wrap">
      <van-list
        v-model="loading"
        :finished="finished"
        finished-text="没有更多了"
        :error.sync="error"
        error-text="请求失败，点击重新加载"
        @load="getList"
      >
        <div class="item" v-for="item in tableList" :key="item.id">
          <item :data="item" />
        </div>
      </van-list>
    </div>
  </div>
</template>

<script>
import {getConstList} from '@/API/fee'
import item from './components/item'
import {getUUID,getEncryptData,getSimpDecryptData} from '@/utils/index'
export default {
  data() {
    return {
      userId: "",
      status: "1", //1 待缴费  2 已缴费
      finished: false,
      error: false,
      loading: true,
      pageNum: 1,
      pageSize: 10,
      tableList: []
    };
  },
  components: {item},
  computed: {},
  mounted() {
    this.status = this.$route.query.status|| '1'
    this.tableList = [];
    this.pageNum = 1;
    this.getList();
  },
  methods: {
    change(status) {
      this.status = status;
      this.tableList = [];
      this.pageNum = 1;
      this.$router.replace({
        name:'feesManager/feeList',
        query:{
          status:this.status
        }
      })
      this.getList();
    },
    //获取列表
    getList() {
      this.loading = true;
      this.error = false;

      var { userInfo } = this.$store.state.user;
      var params = {
        orgId: userInfo.schoolId,
        customerId:userInfo.customerId,
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        auditState: 1, //固定1
        custNo: userInfo.customerNo, //客户号
        payState: this.status ,//payState 1 代缴费 2 已缴费  此字段已无效 可删除
        payType: this.status  //1 代缴费 2 已缴费 已退费 待退费  退费失败
      };
      var pageSize = this.pageSize;
      var tableList = this.tableList;
      var status = this.status;
          var rand = getUUID()
    var newParams = getEncryptData(params, rand)
      getConstList(newParams).then(data => {
        if (data && data.rsCode == "AAAAAAA") {
         var newList = getSimpDecryptData(data.data)
        var list = newList.list||[]
          list.forEach(item => {
            item.status = status;
          });
          var finished = false;
          tableList = tableList.concat(list);
          if (list.length < pageSize) {
            finished = true;
          }
          this.pageNum++
          this.finished = finished;
          this.tableList = tableList;
          console.log(this.tableList)
          this.loading = false;
          this.error = false;
        } else {
          this.$toast(data.rsMsg||'请求失败');
          this.finished = false;
          this.loading = false;
          this.error = true;
        }
      });
    }
  }
};
</script>
<style scoped lang="less">
.wrap {
  min-height: 100%;
  // background: #fff;
}


.item-wrap {
  padding: 16px;
}
.item {
  margin-bottom: 16px;
}
</style>