<template>
  <div class="campus">
    <!-- 首部标题 -->
    <titleBar :title="dataForm.id?'修改禁排信息':'新增禁排信息'"></titleBar>
    <div class="campus1">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="demo-form-inline">
        <!-- 学校名称,学年学期 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="学校名称:" label-width="120px">
              <el-select v-model="dataForm.schoolName" placeholder="学校名称">
                <el-option label="123" value="1"></el-option>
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
        </el-row>
        <!-- 禁排时间 -->
        <el-row>
          <el-col :span="24">禁排时间:</el-col>
        </el-row>
        <hr />
        <br />
        <!-- 周次-->
        <el-row>
          <el-col :span="24">
            <el-form-item label="周次:" label-width="120px">
              <el-checkbox-group v-model="weekNumArr">
                <el-checkbox label="第1周"></el-checkbox>
                <el-checkbox label="第2周"></el-checkbox>
                <el-checkbox label="第3周"></el-checkbox>
                <el-checkbox label="第4周"></el-checkbox>
                <el-checkbox label="第5周"></el-checkbox>
                <el-checkbox label="第6周"></el-checkbox>
                <el-checkbox label="第7周"></el-checkbox>
                <el-checkbox label="第8周"></el-checkbox>
                <el-checkbox label="第9周"></el-checkbox>
                <el-checkbox label="第10周"></el-checkbox>
                <el-checkbox label="第11周"></el-checkbox>
                <el-checkbox label="第12周"></el-checkbox>
                <el-checkbox label="第13周"></el-checkbox>
                <el-checkbox label="第14周"></el-checkbox>
                <el-checkbox label="第15周"></el-checkbox>
                <el-checkbox label="第16周"></el-checkbox>
                <el-checkbox label="第17周"></el-checkbox>
                <el-checkbox label="第18周"></el-checkbox>
                <el-checkbox label="第19周"></el-checkbox>
                <el-checkbox label="第20周"></el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 星期 -->
        <el-row>
          <el-col :span="24">
            <el-form-item label="星期:" label-width="120px">
              <el-checkbox-group v-model="weekArr">
                <el-checkbox label="星期一"></el-checkbox>
                <el-checkbox label="星期二"></el-checkbox>
                <el-checkbox label="星期三"></el-checkbox>
                <el-checkbox label="星期四"></el-checkbox>
                <el-checkbox label="星期五"></el-checkbox>
                <el-checkbox label="星期六"></el-checkbox>
                <el-checkbox label="星期日"></el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 节次 -->
        <el-row>
          <el-col :span="24">
            <el-form-item label="节次:" label-width="120px">
              <el-checkbox-group v-model="orderNumArr">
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
        <!-- 禁排课程 -->
        <el-row>
          <el-col :span="24">禁排课程:</el-col>
        </el-row>
        <hr />
        <br />
        <!-- 班级名称,课程名称 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="班级名称:" label-width="120px">
              <el-select v-model="dataForm.className" placeholder="班级名称">
                <el-option label="班级名称" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="课程名称:" label-width="120px">
              <el-select v-model="dataForm.courseName" placeholder="课程名称">
                <el-option label="课程名称" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 表格组件 -->
        <el-table :data="studentArr" :header-cell-style="tableHeaderColor" border>
          <el-table-column type="selection" width="55"></el-table-column>
          <el-table-column align="center" header-align="center" prop="schoolName" label="学校名称"></el-table-column>
          <el-table-column align="center" header-align="center" prop="courseName" label="课程名称"></el-table-column>
          <el-table-column align="center" header-align="center" prop="courseTypeName" label="课程分类"></el-table-column>
          <el-table-column align="center" header-align="center" prop="teacherName" label="教师姓名"></el-table-column>
          <el-table-column align="center" header-align="center" prop="depId" label="部门"></el-table-column>
          <el-table-column align="center" header-align="center" prop="telephone" label="联系电话"></el-table-column>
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
        <!-- 禁排原因 -->
        <el-row>
          <el-col :span="24">禁排原因:</el-col>
        </el-row>
        <hr />
        <br />
        <!-- 禁排原因 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="禁排原因:" label-width="120px">
              <el-input v-model="dataForm.banDesc"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 提交和返回 -->
        <el-row>
          <div style="text-align:right;">
            <el-button type="primary" plain @click="submitForm">提交</el-button>
            <el-button type="primary" plain @click="back">返回</el-button>
          </div>
        </el-row>
      </el-form>
    </div>
  </div>
</template>
<script>
import { getDataById, addData, updateData } from "@/api/sam/rulesPlan";
import { assignment } from "@/utils/publicMethod";

export default {
  components: {},
  data() {
    return {
      dataForm: {
        schoolName: "", //学校名称
        termId: "", //学年学期
        className: "", //班级名称
        banDesc: "", //禁排原因
        id: "",
        courseName: "" //课程名称
      },
      extIdNameArr: [], //学校名称
      studentArr: [],
      pageIndex: 1,
      pageSize: 10,
      total: 0,
      orderNumArr: [], //节次
      weekArr: [], //星期
      weekNumArr: [] //周次
    };
  },
  computed: {},
  activated() {
    this.queryAbout();
    // this.extIdName();
    this.show = true;
  },
  methods: {
    // // 查询
    async queryAbout() {
      console.log("rulesPlan-add-查询");
      //   this.listLoading = true;
      //   let res = await getPageListByParam(this.dataForm);
      //   setTimeout(() => {
      //     this.studentArr = res.data.list;
      //     this.listLoading = false;
      //   }, 100);
    },
    //下拉列表内容获取
    // extIdName() {
    //   //获取学校名称
    //   getSelect("extId").then(res => {
    //     if (res.rsCode == "AAAAAAA") {
    //       let data = res.data;
    //       this.extIdNameArr = data;
    //     }
    //   });
    // },
    //根据id获取数据
    async init(id) {
      this.dataForm.id = id || "";
      //id存在为编辑
      if (this.dataForm.id) {
        let res = await getDataById({ id: this.dataForm.id });
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          assignment(this.dataForm, data);
        }
      } else {
        //id不存在为新增
        assignment(this.dataForm, {});
      }
    },
    //回调改变show
    // changeShow(num) {
    //   this.show = num;
    // },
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
    //提交正则校验
    submitForm(formName) {
      if (this.dataForm.id) {
        //更改的时候
        this.change();
      } else {
        //新添加的时候
        this.add();
      }
    },
    //添加
    async add() {
      let res = await addData(this.dataForm);
      let data = res.data;
      if (res && res.rsCode == "AAAAAAA") {
        this.$notify({
          title: "成功",
          message: "新增成功",
          type: "success"
        });
        this.$emit("clickBack", true);
      }
    },
    //修改
    async change() {
      let res = await updateData(this.dataForm);
      let data = res.data;
      if (res && res.rsCode == "AAAAAAA") {
        this.$notify({
          title: "成功",
          message: "修改成功",
          type: "success"
        });
        this.$emit("clickBack", true);
      }
    },
    //返回
    back() {
      this.$emit("clickBack", true);
    },
    // 修改table header的背景色
    tableHeaderColor({ row, column, rowIndex, columnIndex }) {
      if (rowIndex === 0) {
        return "background-color: #ccc;text-align: center;";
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
<style lang="scss">
.campus .el-table th {
  background-color: #f5f7fa !important;
  text-align: center;
}
.campus .el-table--enable-row-transition .el-table__body td {
  text-align: center;
}
.campus .el-select {
  width: 100%;
}
</style>