<template>
  <div class="course">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div class="course1" v-if="show">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="demo-form-inline search-form--wrap" label-width="80px">
        <!-- 学校名称,课程分类,课程名称 -->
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
            <el-form-item label="课程分类:">
              <el-select v-model="dataForm.typeId" placeholder="请选择课程分类">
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
            <el-form-item label="课程名称:">
              <el-input v-model="dataForm.courseName"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 学段，状态，查询按钮-->
        <el-row>
          <el-col :span="8">
            <el-form-item label="学段:">
              <el-select v-model="dataForm.sectionId" placeholder="请选择学段">
                <el-option
                  :label="item.dictValue"
                  :value="item.dictCode"
                  v-for="(item,index) in xdArr"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="状态:">
              <el-select v-model="dataForm.state" placeholder="请选择状态">
                <el-option label="全部" value=""></el-option>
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
        <el-table-column prop="courseCode" header-align="center" align="center" label="课程编码"></el-table-column>
        <el-table-column prop="typeName" header-align="center" align="center" label="课程分类"></el-table-column>
        <el-table-column prop="courseName" header-align="center" align="center" label="课程名称"></el-table-column>
        <el-table-column prop="sectionName" header-align="center" align="center" label="学段">
          <!-- <template v-slot="scope">
            <div>{{keyVal(scope.row.sectionId)}}</div>
          </template>-->
        </el-table-column>
        <el-table-column prop="teachWayName" header-align="center" align="center" label="授课方式"></el-table-column>
        <el-table-column prop="totalHours" header-align="center" align="center" label="总学时"></el-table-column>
        <el-table-column prop="weekHours" header-align="center" align="center" label="周学时"></el-table-column>
        <el-table-column prop="textbook" header-align="center" align="center" label="教材"></el-table-column>
        <el-table-column prop="schoolName" header-align="center" align="center" label="学校名称"></el-table-column>
        <el-table-column prop="state" header-align="center" align="center" label="状态"></el-table-column>
        <el-table-column label="操作" style="text-align:center;">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="addorupdata(scope.row.id)">编辑</el-button>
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
    <!-- 新增弹出框 -->
    <addOrUpdate ref="addOrUpdate" v-if="!show" @clickBack="changeShow"></addOrUpdate>
  </div>
</template>
<script>
import addOrUpdate from "./addOrUpdate";
import { getPageListByParam } from "@/api/sam/course";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  components: {
    addOrUpdate
  },
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        typeId: "", //课程分类
        courseName: "", //课程名称
        sectionId: "", //学段
        state: "" //状态
      },
      studentArr: [],
      listLoading: false,
      pageIndex: 1,
      pageSize: 10,
      total: 0,
      extIdNameArr: [], //学校名称
      kcList: [], //课程分类
      dicLists: {}, //字典表
      map: {},
      xdArr: [], //学段类型
      show: true //控制v-if
    };
  },
  activated() {
    this.queryAbout();
    this.TypeName();
    this.show = true;
  },
  computed: {
    // keyVal() {
    //   return key => {
    //     return this.map[key] || key;
    //   };
    // }
  },
  methods: {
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
        this.total = res.data.totalCount;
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
    //获取学段,学校，课程类型
    TypeName() {
      // let map = {};
      getDataListByTypeArray({
        type: ["RKXD", "METHOD_SAM_SCHOOLLIST", "ZXXKC"]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.xdArr = data.RKXD;
          this.xdArr.unshift({ dictCode: "", dictValue: "全部" });
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.extIdNameArr.unshift({ dictCode: "", dictValue: "全部" });
          this.kcList = data.ZXXKC;
          this.kcList.unshift({ dictCode: "", dictValue: "全部" });
          // this.dicLists.push(...data.RKXD);
          // this.dicLists.forEach((item, index) => {
          //   if (!map[item.dictCode]) {
          //     map[item.dictCode] = item.dictValue;
          //   }
          // });
        }
        // this.map = map;
      });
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
    // 打印预览
    print() {
      console.log("course打印预览");
    },
    // 导出excel
    expor() {
      console.log("course导出excel");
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
