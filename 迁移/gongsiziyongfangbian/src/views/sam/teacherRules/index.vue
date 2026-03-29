<template>
  <div class="teacherRules">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div v-if="show" class="teacherRules1">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="demo-form-inline">
        <!-- 学校名称,学年学期,证件类型 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="学校名称:" label-width="120px">
              <el-select v-model="dataForm.extId" placeholder="学校名称">
                <el-option label="北京市海淀区实验小学" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="学年学期:" label-width="120px">
              <el-select v-model="dataForm.termId" placeholder="学年学期">
                <el-option label="学年学期" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="证件类型:" label-width="120px">
              <el-select v-model="dataForm.cardType" placeholder="证件类型">
                <el-option
                  :label="item.dictValue"
                  :value="item.dictCode"
                  v-for="(item,index) in cardTypeArr"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 证件号码,姓名,工号 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="证件号码:" label-width="120px">
              <el-input v-model="dataForm.cardNumber"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="姓名:" label-width="120px">
              <el-input v-model="dataForm.name"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="工号:" label-width="120px">
              <el-input v-model="dataForm.workNumber"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 部门,,查询按钮 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="部门:" label-width="120px">
              <el-select v-model="dataForm.deptId" placeholder="年纪">
                <el-option label="职务甲" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <div style="text-align:right;">
              <el-button plain type="primary" @click="queryAbout">查询</el-button>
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
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55"></el-table-column>
        <el-table-column align="center" header-align="center" prop="termId" label="学年学期"></el-table-column>
        <el-table-column align="center" header-align="center" prop="teacherName" label="姓名"></el-table-column>
        <el-table-column align="center" header-align="center" prop="teacherNumber" label="工号"></el-table-column>
        <el-table-column align="center" header-align="center" prop="sex" label="性别"></el-table-column>
        <el-table-column align="center" header-align="center" prop="cardType" label="证件类型"></el-table-column>
        <el-table-column align="center" header-align="center" prop="cardNumber" label="证件号码"></el-table-column>
        <el-table-column align="center" header-align="center" prop="deptId" label="部门"></el-table-column>
        <el-table-column align="center" header-align="center" prop="amLimit" label="上午限次"></el-table-column>
        <el-table-column align="center" header-align="center" prop="pmLimit" label="下午限次"></el-table-column>
        <el-table-column align="center" header-align="center" prop="dayLimit" label="全天限次"></el-table-column>
        <el-table-column align="center" header-align="center" prop="totalLimit" label="累计限次"></el-table-column>
        <el-table-column align="center" header-align="center" prop="schoolName" label="学校名称"></el-table-column>
        <el-table-column fixed="right" label="操作" width="100">
          <template slot-scope="scope">
            <el-button @click="addorupdata(scope.row.id)" type="text" size="small">编辑</el-button>
            <el-button type="text" size="small" @click="remove(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-form :model="dataForm" class="demo-form-inline">
        <!-- 分页 -->
        <el-row>
          <el-col :span="24" style="height:62px">
            <el-pagination
              @size-change="sizeChangeHandle"
              @current-change="currentChangeHandle"
              :current-page.sync="pageIndex"
              :page-sizes="[10, 20, 50, 100]"
              :page-size="pageSize"
              :total="total"
              layout="total, sizes, prev, pager, next, jumper"
            ></el-pagination>
          </el-col>
        </el-row>
        <!-- 上午限次,下午限次,全天限次 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="上午限次:" label-width="120px">
              <el-input v-model="dataForm.amLimit"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="下午限次:" label-width="120px">
              <el-input v-model="dataForm.pmLimit"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="全天限次:" label-width="120px">
              <el-input v-model="dataForm.dayLimit"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 累计限次 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="累计限次:" label-width="120px">
              <el-input v-model="dataForm.tatalLimit"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <!-- 提交和返回 -->
      <el-row>
        <div style="text-align:right;">
          <el-button type="primary" plain @click="submitForm">提交</el-button>
          <el-button type="primary" plain @click="back">返回</el-button>
        </div>
      </el-row>
    </div>
  </div>
</template>
<script>
import { getPageListByParam } from "@/api/sam/teacherRules";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  props: {},
  components: {},
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        termId: "", //学年学期id
        cardType: "", //证件类型
        cardNumber: "", //证件号码
        workNumber: "", //工号
        name: "", //姓名
        deptId: "", //部门
        amLimit: "", //上午限次
        pmLimit: "", //下午限次
        dayLimit: "", //全天限次
        tatalLimit: "" //累计限次
      },
      multipleSelection: [], //table多选框
      studentArr: [],
      pageIndex: 1,
      cardTypeArr: [], //证件类型
      pageSize: 10,
      total: 0,
      show: true, //控制新增，编辑的显示
      id: "", //带走参数的id
      listLoading: false
    };
  },
  computed: {},
  activated() {
    this.queryAbout();
    this.show = true;
  },
  methods: {
    // 修改table header的背景色
    tableHeaderColor({ rowIndex }) {
      if (rowIndex === 0) {
        return "background-color: #eee;";
      }
    },
    //提交
    submitForm() {
      console.log("teacherRules---提交");
    },
    //table多选框
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    //返回
    back() {
      console.log("teacherRules---返回");
    },
    //删除
    remove(row) {
      this.$confirm("确定删除该行吗？", "确认信息", {
        distinguishCancelAndClose: true,
        confirmButtonText: "确认",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.$notify({
          title: "成功",
          message: "删除成功",
          type: "success"
        });
      });
    },
    // 查询
    async queryAbout() {
      this.listLoading = true;
      let res = await getPageListByParam(this.dataForm);
      this.listLoading = false;
      if (res.rsCode == "AAAAAAA") {
        // this.total = res.data.totalCount;
        this.studentArr = res.data.list;
      }
    },
    //获取证件类型,
    TypeName() {
      let map = {};
      getDataListByTypeArray({ type: ["SFZJLX"] }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.cardTypeArr = data.SFZJLX;
          this.cardTypeArr.unshift({ dictCode: "", dictValue: "全部" });
          this.dicLists.push(...data.SFZJLX);
          this.dicLists.forEach((item, index) => {
            if (!map[item.dictCode]) {
              map[item.dictCode] = item.dictValue;
            }
          });
        }
        this.map = map;
      });
    },
    //编辑
    addorupdata(id) {
      // this.show = false;
      // console.log(id);
      // this.$nextTick(() => {
      //   this.$refs.addupdata.init(id);
      // });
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
  created() {
    this.TypeName();
  },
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