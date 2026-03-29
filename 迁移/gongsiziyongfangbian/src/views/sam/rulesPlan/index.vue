<template>
  <div class="rulesPlan">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div v-if="show" class="rulesPlan1">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="demo-form-inline">
        <!-- 学校名称,学年学期,周次 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="学校名称:" label-width="120px">
              <el-select v-model="dataForm.extId" placeholder="学校名称">
                <el-option
                  :label="item.name"
                  :value="item.name"
                  v-for="(item,index) in extIdNameArr"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="学年学期:" label-width="120px">
              <el-select v-model="dataForm.termId" placeholder="学年学期">
                <el-option label="居民身份证" value="shanghai"></el-option>
                <el-option label="区域二" value="beijing"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="周次:" label-width="120px">
              <el-select v-model="dataForm.weekNum" placeholder="周次">
                <el-option label="14周" value="14周"></el-option>
                <el-option label="15周" value="15周"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 星期,节次,班级名称 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="星期:" label-width="120px">
              <el-select v-model="dataForm.week" placeholder="周次">
                <el-option label="星期一" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="节次:" label-width="120px">
              <el-select v-model="dataForm.orderNum" placeholder="周次">
                <el-option label="第一节" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="班级名称" label-width="120px">
              <el-select v-model="dataForm.className" placeholder="学校名称">
                <el-option label="2018届1班" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 课程名称,禁排原因,,规则批次 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="课程名称:" label-width="120px">
              <el-select v-model="dataForm.courseName" placeholder="课程名称">
                <el-option label="三年级上" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="禁排原因:" label-width="120px">
              <el-input v-model="dataForm.banDesc"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="规则批次:" label-width="120px">
              <el-input v-model="dataForm.banNum"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 开始日期 ,结束日期,查询按钮-->
        <el-row>
          <el-col :span="8">
            <el-form-item label="开始日期:" label-width="120px">
              <el-date-picker v-model="dataForm.beginDate" type="date" placeholder="选择日期">s</el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="结束日期:" label-width="120px">
              <el-date-picker v-model="dataForm.endDate" type="date" placeholder="选择日期"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <div style="text-align:right;">
              <el-button plain type="primary" @click="queryAbout">查询</el-button>
            </div>
          </el-col>
        </el-row>
        <!-- button按钮区 -->
        <el-row>
          <el-col :span="12">
            <el-form-item label-width="0px">
              <el-button plain type="primary" @click="addorupdata()">新增</el-button>
              <el-button plain type="primary" @click="updata()">修改</el-button>
              <el-button plain type="primary" @click="remove()">删除</el-button>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <div style="text-align:right;">
              <el-form-item label-width="0px">
                <el-button plain type="primary" @click="print">打印预览</el-button>
                <el-button plain type="primary" @click="expor">导出EXCEL</el-button>
              </el-form-item>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 表格组件 -->
      <el-table
        :data="studentArr"
        :header-cell-style="tableHeaderColor"
        border
        v-loading="listLoading"
      >
        <el-table-column type="selection" width="55"></el-table-column>
        <el-table-column align="center" header-align="center" prop="termId" label="学年学期"></el-table-column>
        <el-table-column align="center" header-align="center" prop="className" label="日期"></el-table-column>
        <el-table-column align="center" header-align="center" prop="weekNum" label="周次"></el-table-column>
        <el-table-column align="center" header-align="center" prop="week" label="星期"></el-table-column>
        <el-table-column align="center" header-align="center" prop="orderNum" label="节次"></el-table-column>
        <el-table-column align="center" header-align="center" prop="className" label="班级名称"></el-table-column>
        <el-table-column align="center" header-align="center" prop="courseName" label="课程名称"></el-table-column>
        <el-table-column align="center" header-align="center" prop="schoolName" label="教师姓名"></el-table-column>
        <el-table-column align="center" header-align="center" prop="telephone" label="联系电话"></el-table-column>
        <el-table-column align="center" header-align="center" prop="banDesc" label="禁排原因"></el-table-column>
        <el-table-column align="center" header-align="center" prop="banNum" label="规则批次"></el-table-column>
        <el-table-column align="center" header-align="center" prop="schoolName" label="学校名称"></el-table-column>
        <el-table-column fixed="right" label="操作" width="100">
          <template slot-scope="scope">
            <el-button @click="addorupdata(scope.row.id)" type="text" size="small">编辑</el-button>
            <el-button type="text" size="small" @click="remove(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- 分页 -->
      <el-pagination
        @size-change="sizeChangeHandle"
        @current-change="currentChangeHandle"
        :current-page.sync="pageIndex"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pageSize"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
      ></el-pagination>
    </div>
    <!-- 新增，修改组件 -->
    <addOrUpdate v-if="!show" ref="addupdata" @clickBack="changeShow" @success="queryAbout"></addOrUpdate>
  </div>
</template>
<script>
import addOrUpdate from "./addOrUpdate";
import { getPageListByParam, exportData } from "@/api/sam/rulesPlan";
import { getSelect } from "@/api/sam/student";
export default {
  props: {},
  components: {
    addOrUpdate //组件
  },
  data() {
    return {
      dataForm: {
        schoolName: "", //学校名称
        termId: "", //学年学期
        weekNum: "", //周次
        className: "", //班级名称
        week: "", //星期
        orderNum: "", //节次
        courseName: "", //课程名称
        banDesc: "", //禁排原因
        banNum: "", //规则批次
        beginDate: "", //开始日期
        endDate: "" //结束日期
      },
      studentArr: [], //数据
      pageIndex: 1,
      pageSize: 10,
      total: 0,
      show: true, //控制新增，编辑的显示
      id: "", //带走参数的id
      listLoading: false,
      extIdNameArr: [], //学校名称
      dicLists: [] //字典表
    };
  },
  computed: {},
  activated() {
    this.queryAbout();
    this.extIdName();
    this.show = true;
  },
  methods: {
    // 修改table header的背景色
    tableHeaderColor({ rowIndex }) {
      if (rowIndex === 0) {
        return "background-color: #eee;";
      }
    },
    //回调改变show
    changeShow(num) {
      this.queryAbout();
      this.show = num;
    },
    //删除
    remove() {
      console.log("rulesPlan删除");
      // this.$confirm("确定删除该行吗？", "确认信息", {
      //   distinguishCancelAndClose: true,
      //   confirmButtonText: "确认",
      //   cancelButtonText: "取消",
      //   type: "warning"
      // }).then(() => {
      //   this.$notify({
      //     title: "成功",
      //     message: "删除成功",
      //     type: "success"
      //   });
      // });
    },
    //新增或修改
    addorupdata(id) {
      this.show = false;
      this.$nextTick(() => {
        this.$refs.addupdata.init(id);
      });
    },
    //修改
    updata() {
      console.log("rulesPlan修改");
    },
    // 查询
    async queryAbout() {
      this.listLoading = true;
      this.dataForm.pageNum = this.pageIndex;
      this.dataForm.pageCount = this.pageSize;
      let res = await getPageListByParam(this.dataForm);
      this.listLoading = false;
      if (res && res.rsCode == "AAAAAAA") {
        // this.total = res.data.totalCount;
        this.studentArr = res.data.list;
      }
    },
    //获取学校名称
    extIdName() {
      getSelect("extId").then(res => {
        if (res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data;
          this.dicLists.push(...data);
        }
      });
    },
    // 打印预览
    print() {
      console.log("rulesPlan打印预览");
    },
    // 导出excel
    async expor() {
      let res = await exportData();
      if (res.rsCode == "AAAAAAA") {
        console.log(res);
      }
    },
    // 每页数
    sizeChangeHandle(val) {
      this.pageSize = val;
      this.pageIndex = 1;
      this.queryAbout();
    },
    // 当前页
    currentChangeHandle(val) {
      this.pageIndex = val;
      this.queryAbout();
    }
  },
  created() {},
  mounted() {}
};
</script>
<style scoped lang="scss">
.el-form {
  width: 100%;
  .el-form-item {
    .el-form-item__label {
      width: 20%;
    }
    .el-form-item__content {
      width: 100%;
      .el-input {
        width: 100%;
      }
      .el-select {
        width: 100%;
      }
    }
  }
}
.el-table th {
  background-color: #eee;
  text-align: center;
}
</style>