<template>
  <div class="checkCourse">
    <!-- 首部标题 -->
    <titleBar title="查看排课明细"></titleBar>
    <div class="checkCourse1" v-if="show">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="demo-form-inline search-form--wrap" label-width="80px">
        <!-- 学校名称,学年学期,周次 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="学校名称:">
              <el-select v-model="dataForm.extId" placeholder="请选择学校名称">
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
            <el-form-item label="学年学期:">
              <el-select v-model="dataForm.termId" placeholder="请选择学年学期">
                <el-option
                  :label="item.dictValue"
                  :value="item.dictCode"
                  v-for="(item,index) in termList"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="周次:">
              <el-select v-model="dataForm.weekNum" placeholder="请选择班级名称">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!--  星期,节次,年级-->
        <el-row>
          <el-col :span="8">
            <el-form-item label="星期:">
              <el-select v-model="dataForm.weekNum" placeholder="请选择星期">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="节次:">
              <el-select v-model="dataForm.orderNum" placeholder="请选择年级">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="年级:">
              <el-select v-model="dataForm.gradeId" placeholder="请选择年级">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 班级名称,课程名称,教师姓名 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="班级名称:">
              <el-select v-model="dataForm.classId" placeholder="请选择班级名称">
                <el-option
                  :label="item.dictValue"
                  :value="item.dictCode"
                  v-for="(item,index) in classList"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="课程名称:">
              <el-select v-model="dataForm.courseId" placeholder="请选择课程名称">
                <el-option
                  :label="item.dictValue"
                  :value="item.dictCode"
                  v-for="(item,index) in courseList"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="教师姓名:">
              <el-select v-model="dataForm.teacherName" placeholder="请选择教师姓名">
                <el-option
                  :label="item.dictValue"
                  :value="item.dictCode"
                  v-for="(item,index) in teacherList"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!--  联系电话,开始日期,结束日期-->
        <el-row>
          <el-col :span="8">
            <el-form-item label="开始日期:">
              <el-input v-model="dataForm.telephone"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="开始日期:" label-width="120px">
              <el-date-picker v-model="dataForm.beginTime" type="date" placeholder="选择日期">s</el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="结束日期:" label-width="120px">
              <el-date-picker v-model="dataForm.endTime" type="date" placeholder="选择日期"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 查询按钮-->
        <el-row>
          <el-col :span="24">
            <div style="text-align:right;">
              <el-button plain type="primary" @click="queryAbout">查询</el-button>
            </div>
          </el-col>
        </el-row>
        <br />
        <!-- button按钮区 -->
        <el-row>
          <el-col :span="24">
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
        <el-table-column prop="termName" header-align="center" align="center" label="学年学期"></el-table-column>
        <el-table-column prop="weekNum" header-align="center" align="center" label="日期"></el-table-column>
        <el-table-column prop="weekNum" header-align="center" align="center" label="周次"></el-table-column>
        <el-table-column prop="week" header-align="center" align="center" label="星期"></el-table-column>
        <el-table-column prop="orderNum" header-align="center" align="center" label="节次"></el-table-column>
        <el-table-column prop="gradeName" header-align="center" align="center" label="年级"></el-table-column>
        <el-table-column prop="className" header-align="center" align="center" label="班级名称"></el-table-column>
        <el-table-column prop="courseName" header-align="center" align="center" label="课程名称"></el-table-column>
        <el-table-column prop="teacherName" header-align="center" align="center" label="教师姓名"></el-table-column>
        <el-table-column prop="telephone" header-align="center" align="center" label="联系电话"></el-table-column>
        <el-table-column prop="className" header-align="center" align="center" label="教室"></el-table-column>
        <el-table-column prop="schoolName" header-align="center" align="center" label="学校名称"></el-table-column>
        <!-- <el-table-column label="操作" style="text-align:center;">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="addorupdata(scope.row.id)">编辑</el-button>
            <el-button type="text" size="small" @click="remove(scope.row)">删除</el-button>
          </template>
        </el-table-column>-->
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
  </div>
</template>
<script>
import { getPageListByParam, exportData } from "@/api/sam/checkCourse";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  components: {},
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        termId: "", //学年学期
        weekNum: "", //周次
        orderNum: "", //节次
        gradeId: "", //年级
        classId: "", //班级
        beginTime: "", //开始时间
        endTime: "", //结束时间
        telephone: "", //联系电话
        teacherName: "", //教师姓名
        courseId: "" //课程
      },
      studentArr: [],
      extIdNameArr: [], //学校名称
      termList: [], //学年学期
      courseList: [], //课程类型
      classList: [], //班级名称
      teacherList: [], //教师名称
      listLoading: false,
      pageIndex: 1,
      pageSize: 10,
      total: 0,
      dicLists: {}, //字典表
      map: {},
      xdArr: [], //学段类型
      show: true //控制v-if
    };
  },
  activated() {
    this.TypeName();
  },
  computed: {},
  methods: {
    //获取学校名称,学年学期，班级，课程,教师
    TypeName() {
      getDataListByTypeArray({
        type: [
          "METHOD_SAM_SCHOOLLIST",
          "METHOD_SAM_TERMLIST",
          "METHOD_SAM_CLASSLIST",
          "METHOD_SAM_COURSELIST",
          "METHOD_SAM_TEACHERLIST"
        ]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.extIdNameArr.unshift({ dictCode: "", dictValue: "全部" });
          this.courseList = data.METHOD_SAM_COURSELIST;
          this.courseList.unshift({ dictCode: "", dictValue: "全部" });
          this.classList = data.METHOD_SAM_CLASSLIST;
          this.classList.unshift({ dictCode: "", dictValue: "全部" });
          this.termList = data.METHOD_SAM_TERMLIST;
          this.termList.unshift({ dictCode: "", dictValue: "全部" });
          this.teacherList = data.METHOD_SAM_TEACHERLIST;
          this.teacherList.unshift({ dictCode: "", dictValue: "全部" });
        }
      });
    },
    // 修改table header的背景色
    tableHeaderColor({ row, column, rowIndex, columnIndex }) {
      if (rowIndex === 0) {
        return "background-color: #ccc;text-align: center;";
      }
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
    //新增或编辑
    addorupdata(id) {
      this.show = false;
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id);
      });
    },
    //删除
    // remove(row) {
    //   this.$confirm("确定删除该行吗？", "确认信息", {
    //     distinguishCancelAndClose: true,
    //     confirmButtonText: "确认",
    //     cancelButtonText: "取消",
    //     type: "warning"
    //   }).then(() => {
    //     this.$notify({
    //       title: "成功",
    //       message: "删除成功",
    //       type: "success"
    //     });
    //   });
    // },
    // 打印预览
    print() {
      console.log("course打印预览");
    },
    // 导出excel
    async expor() {
      console.log("checkMent导出excel");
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
  created() {
    this.queryAbout();
    this.TypeName();
  },
  mounted() {}
};
</script>
<style lang="scss">
.term .el-table th {
  background-color: #f5f7fa !important;
  text-align: center;
}
.term .el-table--enable-row-transition .el-table__body td {
  text-align: center;
}
.term .el-select {
  width: 100%;
}
.term .el-date-editor.el-input,
.el-date-editor.el-input__inner {
  width: 100%;
}
</style>
