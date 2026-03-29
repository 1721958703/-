<template>
    <div class="operator">
        <titleBar title="登录日志"></titleBar>
        <div v-if="flag">
            <el-form :model="sizeForm">
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="登录名:" label-width="120px">
                            <el-input v-model="sizeForm.userName" placeholder="登录名"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item >
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item style="text-align:right">
                            <el-button plain @click="inofList(1)" type="primary">查询</el-button>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <!-- <el-col :span="8">
                        <el-form-item label="开始日期：" label-width="120px">
                            <el-date-picker v-model="sizeForm.startDate" :picker-options="starTime" type="date" placeholder="选择日期" format="yyyy 年 MM 月 dd 日" value-format="yyyy-MM-dd">
                            </el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="结束日期：" label-width="120px">
                            <el-date-picker v-model="sizeForm.endDate" :picker-options="endTime" type="date" placeholder="选择日期" format="yyyy 年 MM 月 dd 日" value-format="yyyy-MM-dd">
                            </el-date-picker>
                        </el-form-item>
                    </el-col> -->
                    <el-col :span="8">
                        <!-- <el-form-item style="text-align:right">
                            <el-button plain @click="inofList(1)" type="primary">查询</el-button>
                        </el-form-item> -->
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-table :data="tableData" max-height="500" border style="width: 100%" v-loading="ding">
                            <el-table-column prop="userName" label="登录名" align="center"> </el-table-column>
                            <el-table-column prop="result" align="center" label="登录结果"> </el-table-column>
                            <el-table-column prop="datelines" label="操作时间" align="center"> </el-table-column>
                        </el-table>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24" class="col_pagination">
                        <el-pagination class="el_pagination" @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="pageNum" :page-sizes="[10, 20, 50, 100]" :page-size="pageCount" layout="total, sizes, prev, pager, next, jumper" :total="total">
                        </el-pagination>
                    </el-col>
                </el-row>
            </el-form>
        </div>
    </div> 
</template>
<script>
import {getLoginLog} from '@/api/systemManagement/loginLog.js'
import { mapGetters } from "vuex";
import { getNowFormatDate } from "@/utils";
export default {
  data() {
    return {
      ding: false,
      flag: true,
      tableData: [],
      total: 0,
      pageNum: 1,
      pageCount: 10,
      label: "",
      treeVisible: false,
      operData: [],
      sizeForm: {
        userName: "", //登录名
        operationType: "", //振作状态
        startDate: "", //开始时间
        endDate: "", //结束时间
      },
      format_type: function(row) {
        switch (row.logAction) {
          case "0":
            return;
            break;
          case "1":
            return "新增";
            break;
          case "2":
            return "修改";
            break;
          case "3":
            return "删除";
            break;
          case "4":
            return "不可用";
            break;
          case "5":
            return "查询";
            break;
          case "6":
            return "登录";
            break;
          case "7":
            return "登出";
            break;
          case "8":
            return "重置密码";
            break;
          case "9":
            return "修改密码";
            break;
          case "10":
            return "挂失";
            break;
          case "11":
            return "解挂";
            break;
          case "12":
            return "挂失补卡";
            break;
          case "13":
            return "坏卡补卡";
            break;
          case "14":
            return "换正式卡";
            break;
          case "15":
            return "绑定";
            break;
          case "99":
            return "其他";
            break;
          default:
            return "-";
        }
      },
      starTime: {
        disabledDate: time => {
          let curDate = new Date(this.sizeForm.endDate).getTime()
            ? new Date(this.sizeForm.endDate).getTime()
            : Date.now();
          let three = 90 * 24 * 3600 * 1000;
          if (
            new Date(this.sizeForm.startDate).getTime() + three <
            new Date(this.sizeForm.endDate).getTime()
          ) {
            this.sizeForm.endDate = "";
          }
          if (this.sizeForm.endDate != "") {
            return time.getTime() > Date.now() || time.getTime() > curDate;
          } else {
            return time.getTime() > Date.now();
          }
        }
      },
      endTime: {
        disabledDate: time => {
          let curDate = new Date(this.sizeForm.startDate).getTime();
          let three = 90 * 24 * 3600 * 1000;
          let date = curDate ? curDate + three : Date.now();
          return time.getTime() < curDate || time.getTime() > date;
        }
      }
    };
  },
  components: {
  
  },
  mounted() {
    this.sizeForm.startDate = getNowFormatDate("fiext");
    this.sizeForm.endDate = getNowFormatDate();
    this.inofList();
  },
  methods: {
    orgKey(data) {
      this.sizeForm.organization = data.value;
    },
    // 查询
    inofList(id) {
      this.ding = true;
      if (id) {
        this.pageNum = 1;
      }
      let params={
        userName:this.sizeForm.userName,
        pageIndex:this.pageNum,
        pageSize:this.pageCount,

      }
      getLoginLog(params).then(res=>{
        if(res&&res.code==200){
          this.tableData=res.data.beanList
          this.total=res.data.totalCount
          this.ding = false;
        }
      })
    
    },
    // 每页条数
    handleSizeChange(val) {
      this.pageCount = val;
      this.inofList();
    },
    handleCurrentChange(val) {
      this.pageNum = val;
      this.inofList();
    },
    //   编辑
    handleEdit(index, row) {
      this.flag = false;
      this.$nextTick(() => {
        this.$refs.reference.setTitle(row);
      });
    }
  },
  computed: {
    ...mapGetters(["orgTree", "getOrgId", "getOperId"])
  }
};
</script>

<style lang="scss" scoped>
.operator {
  width: 100%;
}
</style>