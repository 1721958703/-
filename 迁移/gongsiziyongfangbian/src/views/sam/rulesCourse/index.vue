<template>
  <div class="rulesCourse">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div v-if="show" class="rulesCourse1">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="demo-form-inline">
        <!-- 学校名称,学年学期,课程分类 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="学校名称:" label-width="120px">
              <el-select v-model="dataForm.schoolName" placeholder="学校名称">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="学年学期:" label-width="120px">
              <el-select v-model="dataForm.termName" placeholder="学年学期">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="课程分类:" label-width="120px">
              <el-select v-model="dataForm.courseType" placeholder="课程分类">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 课程名称,,查询按钮 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="课程名称:" label-width="120px">
              <el-input v-model="dataForm.courseName"></el-input>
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
        <el-table-column align="center" header-align="center" prop="termName" label="学年学期"></el-table-column>
        <el-table-column align="center" header-align="center" prop="courseTypeName" label="课程分类"></el-table-column>
        <el-table-column align="center" header-align="center" prop="courseName" label="课程名称"></el-table-column>
        <el-table-column align="center" header-align="center" prop="totalHours" label="总学时"></el-table-column>
        <el-table-column align="center" header-align="center" prop="weekHours" label="周学时"></el-table-column>
        <el-table-column align="center" header-align="center" prop="priorType" label="优先级"></el-table-column>
        <el-table-column align="center" header-align="center" prop="intervalType" label="单双周"></el-table-column>
        <el-table-column align="center" header-align="center" prop="recommendNum" label="推荐节次"></el-table-column>
        <el-table-column align="center" header-align="center" prop="normalNum" label="可排节次"></el-table-column>
        <el-table-column align="center" header-align="center" prop="deprecateNum" label="不推荐节次"></el-table-column>
        <el-table-column align="center" header-align="center" prop="schoolName" label="学校名称"></el-table-column>
        <el-table-column fixed="right" label="操作" width="100">
          <template slot-scope="scope">
            <el-button @click="addorupdata(scope.row.id)" type="text" size="small">编辑</el-button>
            <el-button type="text" size="small" @click="remove(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <!-- table表格 -->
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
        <!-- 优先级,单双周 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="优先级:" label-width="120px">
              <el-select v-model="dataForm.priorType" placeholder="优先级">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="单双周:" label-width="120px">
              <el-select v-model="dataForm.intervalType" placeholder="单双周">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 推荐节次多选 -->
        <el-row>
          <el-col :span="24">
            <el-form-item label="推荐节次:" label-width="120px">
              <el-checkbox-group v-model="recommendNumArr">
                <el-checkbox label="第一节"></el-checkbox>
                <el-checkbox label="第二节"></el-checkbox>
                <el-checkbox label="第三节"></el-checkbox>
                <el-checkbox label="第四节"></el-checkbox>
                <el-checkbox label="第五节"></el-checkbox>
                <el-checkbox label="第六节"></el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 可排节次多选 -->
        <el-row>
          <el-col :span="24">
            <el-form-item label="可排节次:" label-width="120px">
              <el-checkbox-group v-model="normalNumArr">
                <el-checkbox label="第一节"></el-checkbox>
                <el-checkbox label="第二节"></el-checkbox>
                <el-checkbox label="第三节"></el-checkbox>
                <el-checkbox label="第四节"></el-checkbox>
                <el-checkbox label="第五节"></el-checkbox>
                <el-checkbox label="第六节"></el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 不推荐节次多选 -->
        <el-row>
          <el-col :span="24">
            <el-form-item label="不推荐节次:" label-width="120px">
              <el-checkbox-group v-model="deprecateNumArr">
                <el-checkbox label="第一节"></el-checkbox>
                <el-checkbox label="第二节"></el-checkbox>
                <el-checkbox label="第三节"></el-checkbox>
                <el-checkbox label="第四节"></el-checkbox>
                <el-checkbox label="第五节"></el-checkbox>
                <el-checkbox label="第六节"></el-checkbox>
              </el-checkbox-group>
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
import { getPageListByParam } from "@/api/sam/rulesCourse";

export default {
  props: {},
  components: {},
  data() {
    return {
      dataForm: {
        courseName: "", //课程名称*
        schoolName: "", //学校名称*
        termName: "", //学年学期*
        courseType: "" //课程分类*
      },
      multipleSelection: [], //table多选框
      deprecateNumArr: [], //不推荐节次多选
      recommendNumArr: [], //推荐节次多选
      normalNumArr: [], //可排节次多选
      studentArr: [], //table数据
      pageIndex: 1,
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
    //table多选框
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    //提交
    submitForm() {
      console.log("teacherRules---提交");
      console.log(this.deprecateNumArr, "不推荐节次多选");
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
      this.dataForm.pageNum = this.pageIndex;
      this.dataForm.pageCount = this.pageSize;
      let res = await getPageListByParam(this.dataForm);
      this.listLoading = false;
      if (res.rsCode == "AAAAAAA") {
        // this.total = res.data.totalCount;
        this.studentArr = res.data.list;
      }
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