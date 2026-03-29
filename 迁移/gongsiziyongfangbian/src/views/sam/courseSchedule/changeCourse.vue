<template>
  <div class="changeCourse">
    <!-- 首部标题 -->
    <titleBar title="修改排课信息"></titleBar>
    <div v-if="show" class="changeCourse1">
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
              <el-select v-model="dataForm.classTypeId" placeholder="课程分类">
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
        <!-- 教师姓名,查询按钮 -->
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
          <el-col :span="16">
            <div style="text-align:right;">
              <el-button plain type="primary" @click="queryAbout">查询</el-button>
            </div>
          </el-col>
        </el-row>
        <!-- 表格组件 -->
        <el-row>
          <el-col :span="24">
            <el-table
              :data="studentArr"
              :header-cell-style="tableHeaderColor"
              border
              v-loading="listLoading"
            >
              <el-table-column type="selection" width="55"></el-table-column>
              <el-table-column align="center" header-align="center" prop="className" label="班级名称"></el-table-column>
              <el-table-column align="center" header-align="center" prop="courseName" label="课程名称"></el-table-column>
              <el-table-column
                align="center"
                header-align="center"
                prop="courseTypeName"
                label="课程分类"
              ></el-table-column>
              <el-table-column align="center" header-align="center" prop="teacherName" label="教师姓名"></el-table-column>
              <el-table-column align="center" header-align="center" prop="deptId" label="部门"></el-table-column>
              <el-table-column
                align="center"
                header-align="center"
                prop="totalHours"
                label="总学时/已排"
              ></el-table-column>
              <el-table-column align="center" header-align="center" prop="weekHours" label="周学时/已排"></el-table-column>
              <el-table-column align="center" header-align="center" prop="termName" label="学年学期"></el-table-column>
              <el-table-column align="center" header-align="center" prop="schoolName" label="学校名称"></el-table-column>
            </el-table>
          </el-col>
        </el-row>
        <!-- 排课日期,周次,星期 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="排课日期:" label-width="120px">
              <el-select v-model="dataForm.changeData" placeholder="排课日期">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="周次:" label-width="120px">
              <el-select v-model="dataForm.weekNum" placeholder="周次">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="星期:" label-width="120px">
              <el-select v-model="dataForm.week" placeholder="星期">
                <el-option label="甲" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 节次,教室,连堂课 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="节次:" label-width="120px">
              <el-select v-model="dataForm.orderNum" placeholder="节次">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="教室:" label-width="120px">
              <el-select v-model="dataForm.classroom" placeholder="教室">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label-width="120px">
              <el-checkbox v-model="checked">连堂课</el-checkbox>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 分页 -->
        <el-row>
          <el-col :span="24">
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
        <!-- 提交,取消 -->
        <el-row>
          <div style="text-align:right;">
            <el-button type="primary" @click="submit">提交</el-button>
            <el-button @click="cancel">取消</el-button>
          </div>
        </el-row>
      </el-form>
    </div>
  </div>
</template>
<script>
import { assignment } from "@/utils/publicMethod";
import { getDataById, updateData } from "@/api/sam/courseSchedule";
import { getDataListByTypeArray } from "@/api/common/dicLists";
export default {
  props: ["Id1"],
  components: {},
  data() {
    return {
      dataForm: {
        id: "",
        extId: "", //学校名称
        termId: "", //学年学期id
        classId: "", //班级id*
        classTypeId: "", //课程分类
        courseId: "", //课程id
        weekNum: "", //周次
        week: "", //星期
        deptId: "", //部门
        classroom: "", //教室
        changeData: "", //修改排课日期
        orderNum: "", //节次
        teacherName: "" //教师id
      },
      checked: false, //连堂课选择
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
  activated() {},
  methods: {
    //根据id获取数据
    async init(id) {
      this.dataForm.id = this.Id1 || "";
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
    // 修改table header的背景色
    tableHeaderColor({ rowIndex }) {
      if (rowIndex === 0) {
        return "background-color: #eee;";
      }
    },
    //提交
    async submit() {
      let res = await updateData();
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
    cancel() {
      this.$emit("clickBack", true);
    },
    // 查询
    async queryAbout() {
      this.listLoading = true;
      this.dataForm.pageNum = this.pageIndex;
      this.dataForm.pageCount = this.pageSize;
      // let res = await getPageListByParam(this.dataForm);
      // this.listLoading = false;
      // if (res.rsCode == "AAAAAAA") {
      //   this.total = res.data.totalCount;
      //   this.studentArr = res.data.list;
      // }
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
    this.init();
    this.show = true;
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