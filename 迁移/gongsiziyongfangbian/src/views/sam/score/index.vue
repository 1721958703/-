<template>
  <div class="score">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div v-if="show" class="score1">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="search-form--wrap">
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
                  v-for="(item,index) in termArr"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="班级名称:" label-width="120px">
              <el-select v-model="dataForm.classId" placeholder="班级名称">
                <el-option
                  :label="item.className"
                  :value="item.classId"
                  v-for="(item,index) in classArr"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 课程别名,学号,学生姓名 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="课程别名:" label-width="120px">
              <el-select v-model="dataForm.courseName" placeholder="课程别名">
                <el-option label="三年级英语" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="学号:" label-width="120px">
              <el-input v-model="dataForm.studentNumber"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="学生姓名:" label-width="120px">
              <el-input v-model="dataForm.studentName"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 任课老师,操作员,查询按钮 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="任课老师:" label-width="120px">
              <el-input v-model="dataForm.teacherName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="操作员:" label-width="120px">
              <el-select v-model="dataForm.updateUser" placeholder="操作员">
                <el-option label="张老师" value="张老师"></el-option>
                <el-option label="李老师" value="李老师"></el-option>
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
              <el-button plain type="primary" @click="impor">批量导入</el-button>
              <el-button plain type="primary" @click="download">下载模板</el-button>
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
        <el-table-column align="center" header-align="center" prop="examTime" label="考试日期"></el-table-column>
        <el-table-column align="center" header-align="center" prop="className" label="班级名称"></el-table-column>
        <el-table-column align="center" header-align="center" prop="courseName" label="课程名称">
          <!-- <template v-slot="scope">
            <div>{{keyVal(scope.row.termId , 'termId')}}</div>
          </template>-->
        </el-table-column>
        <el-table-column align="center" header-align="center" prop="studentNumber" label="学号"></el-table-column>
        <el-table-column align="center" header-align="center" prop="studentName" label="学生姓名"></el-table-column>
        <el-table-column align="center" header-align="center" prop="score" label="成绩"></el-table-column>
        <el-table-column align="center" header-align="center" prop="teacherName" label="任课老师">
          <!-- <template v-slot="scope">
            <div>{{keyVal1(scope.row.teacherId)}}</div>
          </template>-->
        </el-table-column>
        <el-table-column align="center" header-align="center" prop="examTime" label="最后更新时间"></el-table-column>
        <el-table-column align="center" header-align="center" prop="updateUser" label="操作员">
          <!-- <template v-slot="scope">
            <div>{{keyVal2(scope.row.extId)}}</div>
          </template>-->
        </el-table-column>
        <el-table-column align="center" header-align="center" prop="schoolName" label="学校名称">
          <!-- <template v-slot="scope">
            <div>{{keyVal3(scope.row.updateUser)}}</div>
          </template>-->
        </el-table-column>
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
import { getPageListByParam } from "@/api/sam/score";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  props: {},
  components: {
    addOrUpdate
  },
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        termId: "", //学年学期
        classId: "", //所属班级
        studentName: "", //学生姓名
        studentNumber: "", //学号
        courseId: "", //课程别名
        teacherName: "", //任课老师
        updateUser: "" //操作员
      },
      pageIndex: 1,
      pageSize: 10,
      total: 0,
      studentArr: [], //数据
      show: true, //控制新增，编辑的显示
      id: "", //带走参数的id
      listLoading: false,
      extIdNameArr: [], //学校名称
      termArr: [], //学年学期
      classArr: [], //班级
      dicLists: {}, //字典表
      list: []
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
    //获取学校名称,学年学期，班级
    TypeName() {
      getDataListByTypeArray({
        type: [
          "METHOD_SAM_SCHOOLLIST",
          "METHOD_SAM_TERMLIST",
          "METHOD_SAM_CLASSLIST"
        ]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.extIdNameArr.unshift({ dictCode: "", dictValue: "全部" });
          this.termArr = data.METHOD_SAM_TERMLIST;
          this.termArr.unshift({ termId: "", termName: "全部" });
          this.classArr = data.METHOD_SAM_CLASSLIST;
          this.classArr.unshift({ classId: "", className: "全部" });
        }
      });
    },
    //回调改变show
    changeShow(num) {
      this.queryAbout();
      this.TypeName();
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
      this.$nextTick(() => {
        this.$refs.addupdata.init(id);
      });
    },
    // 批量导入
    impor() {
      console.log("studet批量导入");
    },
    // 下载模板
    download() {
      console.log("studet下载模板");
    },
    // 打印预览
    print() {
      console.log("studet打印预览");
    },
    // 导出excel
    expor() {
      console.log("studet导出excel");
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