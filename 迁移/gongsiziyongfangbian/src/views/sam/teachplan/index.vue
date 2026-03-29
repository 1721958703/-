<template>
  <div class="teacher">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div v-if="show" class="teacher1">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="demo-form-inline">
        <!-- 学校名称,学年学期,班级名称 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="学校名称:" label-width="120px">
              <el-select v-model="dataForm.extId" placeholder="学校名称">
                <el-option
                  :label="item.dictValue"
                  :value="item.dictCode"
                  v-for="(item,index) in extIdNameArr"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="学年学期:" label-width="120px">
              <el-select v-model="dataForm.termId" placeholder="学年学期">
                <el-option
                  :label="item.termName"
                  :value="item.termId"
                  v-for="(item,index) in termList"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="班级名称" label-width="120px">
              <el-select v-model="dataForm.classId" placeholder="学校名称">
                <el-option
                  :label="item.className"
                  :value="item.classId"
                  v-for="(item,index) in classList"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 课程分类,课程名称,部门 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="课程分类:" label-width="120px">
              <el-select v-model="dataForm.courseTypeId" placeholder="课程分类">
                <el-option
                  :label="item.dictValue"
                  :value="item.dictCode"
                  v-for="(item,index) in kcList"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="课程名称:" label-width="120px">
              <el-select v-model="dataForm.courseId" placeholder="课程名称">
                <el-option
                  :label="item.courseName"
                  :value="item.courseId"
                  v-for="(item,index) in courseList"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="部门:" label-width="120px">
              <el-select v-model="dataForm.deptId" placeholder="部门">
                <el-option label="甲" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 教师姓名,状态,查询按钮 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="教师姓名:" label-width="120px">
              <el-select v-model="dataForm.teacherName" placeholder="教师姓名">
                <el-option
                  :label="item.teacherName"
                  :value="item.teacherId"
                  v-for="(item,index) in teacherList"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="状态:" label-width="120px">
              <el-select v-model="dataForm.state" placeholder="状态">
                <el-option label="全部" value></el-option>
                <el-option label="可用" value="0"></el-option>
                <el-option label="禁用" value="1"></el-option>
              </el-select>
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
        <el-table-column align="center" header-align="center" prop="termName" label="学年学期"></el-table-column>
        <el-table-column align="center" header-align="center" prop="className" label="班级名称"></el-table-column>
        <el-table-column align="center" header-align="center" prop="courseName" label="课程名称"></el-table-column>
        <el-table-column align="center" header-align="center" prop="courseTypeName" label="课程分类"></el-table-column>
        <el-table-column align="center" header-align="center" prop="teacherName" label="教师姓名"></el-table-column>
        <el-table-column align="center" header-align="center" prop="deptId" label="部门"></el-table-column>
        <el-table-column align="center" header-align="center" prop="remarkMsg" label="备注"></el-table-column>
        <el-table-column align="center" header-align="center" prop="schoolName" label="学校名称"></el-table-column>
        <el-table-column align="center" header-align="center" prop="state" label="状态"></el-table-column>
        <el-table-column fixed="right" label="操作" width="100">
          <template slot-scope="scope">
            <el-button @click="addorupdata(scope.row.id)" type="text" size="small">编辑</el-button>
            <!-- <el-button type="text" size="small" @click="remove(scope.row)">删除</el-button> -->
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
import { getPageListByParam } from "@/api/sam/teachplan";
import { getDataListByTypeArray } from "@/api/common/dicLists";
export default {
  props: {},
  components: {
    addOrUpdate //组件
  },
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        termId: "", //学年学期id
        classId: "", //班级id*
        courseTypeId: "", //课程分类
        courseId: "", //课程id
        deptId: "", //部门
        teacherName: "", //教师id
        state: "" //状态
      },
      studentArr: [],
      pageIndex: 1,
      pageSize: 10,
      total: 0,
      show: true, //控制新增，编辑的显示
      id: "", //带走参数的id
      listLoading: false,
      extIdNameArr: [], //学校名称
      kcList: [], //课程类型
      courseList: [], //课程名称
      teacherList: [], //教师姓名
      termList: [], //学年学期
      classList: [], //班级名称
      dicLists: [] //字典表
    };
  },
  computed: {},
  activated() {
    this.queryAbout();
    this.TypeName();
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
        this.total = res.data.totalCount;
        this.studentArr = res.data.list;
      }
    },
    //新增或编辑
    addorupdata(id) {
      this.show = false;
      // console.log(id);
      this.$nextTick(() => {
        this.$refs.addupdata.init(id);
      });
    },
    //获取课程,学校，课程类型,教师姓名,学年学期,班级名称
    TypeName() {
      getDataListByTypeArray({
        type: [
          "METHOD_SAM_COURSELIST",
          "METHOD_SAM_SCHOOLLIST",
          "ZXXKC",
          "METHOD_SAM_TEACHERLIST",
          "METHOD_SAM_TERMLIST",
          "METHOD_SAM_CLASSLIST"
        ]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.courseList = data.METHOD_SAM_COURSELIST;
          this.courseList.unshift({ courseId: "", courseName: "全部" });
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.extIdNameArr.unshift({ dictCode: "", dictValue: "全部" });
          this.kcList = data.ZXXKC;
          this.kcList.unshift({ dictCode: "", dictValue: "全部" });
          this.teacherList = data.METHOD_SAM_TEACHERLIST;
          this.teacherList.unshift({ teacherId: "", teacherName: "全部" });
          this.termList = data.METHOD_SAM_TERMLIST;
          this.termList.unshift({ termId: "", termName: "全部" });
          this.classList = data.METHOD_SAM_CLASSLIST;
          this.classList.unshift({ classId: "", className: "全部" });
        }
      });
    },
    // 打印预览
    print() {
      console.log("teacher打印预览");
    },
    // 导出excel
    expor() {
      console.log("teacher导出excel");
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