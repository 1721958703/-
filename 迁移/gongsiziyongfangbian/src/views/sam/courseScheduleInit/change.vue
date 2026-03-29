<template>
  <div class="calendar">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div class="calendar1">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="demo-form-inline search-form--wrap" label-width="80px">
        <!-- 学校名称,学年学期,班级名称 -->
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
            <el-form-item label="班级名称:">
              <el-select v-model="dataForm.classId" placeholder="班级名称">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!--课程分类，课程名称，查询按钮-->
        <el-row>
          <el-col :span="8">
            <el-form-item label="课程分类:" label-width="80px">
              <el-select v-model="dataForm.courseType" placeholder="课程分类">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="课程名称:" label-width="80px">
              <el-input v-model="dataForm.courseName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <div style="text-align:right;">
              <el-button plain type="primary" @click="queryAbout">查询</el-button>
            </div>
          </el-col>
        </el-row>
        <br />
        <!-- 表格 -->
        <el-row>
          <!-- 表格组件 -->
          <el-table
            :data="studentArr"
            :header-cell-style="tableHeaderColor"
            border
            v-loading="listLoading"
          >
            <el-table-column type="selection" width="55"></el-table-column>
            <el-table-column align="center" header-align="center" prop="className" label="班级名称"></el-table-column>
            <el-table-column align="center" header-align="center" prop="courseName" label="课程名称"></el-table-column>
            <el-table-column align="center" header-align="center" prop="courseType" label="课程分类"></el-table-column>
            <el-table-column align="center" header-align="center" prop="teacherName" label="教师姓名"></el-table-column>
            <el-table-column align="center" header-align="center" prop="deptId" label="部门"></el-table-column>
            <el-table-column align="center" header-align="center" prop="tremName" label="学年学期"></el-table-column>
            <el-table-column align="center" header-align="center" prop="schoolName" label="学校名称"></el-table-column>
            <!-- <el-table-column fixed="right" label="操作" width="100">
              <template slot-scope="scope">
                <el-button @click="addorupdata(scope.row.id)" type="text" size="small">编辑</el-button>
                <el-button type="text" size="small" @click="remove(scope.row)">删除</el-button>
              </template>
            </el-table-column>-->
          </el-table>
        </el-row>
        <!-- 分页 -->
        <el-row>
          <el-pagination
            @size-change="sizeChangeHandle"
            @current-change="currentChangeHandle"
            :current-page.sync="pageIndex"
            :page-sizes="[10, 20, 50, 100]"
            :page-size="pageSize"
            :total="total"
            layout="total, sizes, prev, pager, next, jumper"
          ></el-pagination>
        </el-row>
        <br />
        <!-- 星期，节次 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="星期:">
              <el-select v-model="dataForm.week" placeholder="星期">
                <el-option label="星期一" value="1"></el-option>
                <el-option label="星期二" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="节次:">
              <el-select v-model="dataForm.orderNum" placeholder="节次">
                <el-option label="第一节" value="1"></el-option>
                <el-option label="第二节" value="2"></el-option>
              </el-select>
            </el-form-item>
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
import { getPageListByParam } from "@/api/sam/course";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  components: {},
  props: ["changeId"],
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        termId: "", //学年学期
        classId: "", //班级名称
        courseType: "", //课程分类
        week: "", //星期
        orderNum: "", //节次
        courseName: "" //课程名称
      },
      studentArr: [],
      listLoading: false,
      pageIndex: 1,
      pageSize: 10,
      total: 0,
      extIdNameArr: [], //学校名称
      termList: [] //学年学期
    };
  },
  activated() {
    // this.queryAbout();
    this.TypeName();
    this.show = true;
  },
  computed: {},
  methods: {
    //提交正则校验
    submit() {
      console.log(this.dataForm);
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
      let res = await getPageListByParam(this.dataForm);
      this.listLoading = false;
      if (res && res.rsCode == "AAAAAAA") {
        this.total = res.data.totalCount;
        this.studentArr = res.data.list;
      }
    },
    //学校，学年学期
    TypeName() {
      getDataListByTypeArray({
        type: ["METHOD_SAM_SCHOOLLIST", "METHOD_SAM_TERMLIST"]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.extIdNameArr.unshift({ dictCode: "", dictValue: "全部" });
          this.termList = data.METHOD_SAM_TERMLIST;
          this.termList.unshift({ dictCode: "", dictValue: "全部" });
        }
      });
    },
    // 每页数
    sizeChangeHandle(val) {
      this.pageSize = val;
      this.pageIndex = 1;
      this.queryAbout();
    },
    // 当前页s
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
