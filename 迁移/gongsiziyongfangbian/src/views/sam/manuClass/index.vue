<template>
  <div class="classlist">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div v-if="show" class="classlist1">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="demo-form-inline">
        <!-- 学校名称,学年学期,周次 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="学校名称:" label-width="120px">
              <el-select v-model="dataForm.extId" placeholder="学校名称">
                <el-option label="北京市海淀区实验小学" value="北京市海淀区实验小学"></el-option>
                <el-option label="北京市朝阳区实验小学" value="北京市朝阳区实验小学"></el-option>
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
        <!-- 教室,,查询按钮 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="教室:" label-width="120px">
              <el-select v-model="dataForm.class" placeholder="教室">
                <el-option label="三年级教室" value="三年级教室"></el-option>
                <el-option label="四年级教室" value="四年级教室"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <div style="text-align:right;">
              <el-button plain type="primary" @click="queryAbout">查询</el-button>
            </div>
          </el-col>
        </el-row>
        <!-- button按钮区 -->
        <el-row>
          <el-col :span="12">
            <el-form-item label-width="0px">
              <el-button plain type="primary" @click="addorupdata">查看课程排课汇总</el-button>
              <el-button plain type="primary" @click="print">查看教师排课汇总</el-button>
              <el-button plain type="primary" @click="expor">查看排课明细</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <!-- 表格组件 -->
      <el-table
        :data="studentArr"
        :header-cell-style="tableHeaderColor"
        border
        stripe
        v-loading="listLoading"
      >
        <el-table-column align="center" header-align="center" prop="termId" label="节次\星期"></el-table-column>
        <el-table-column
          align="center"
          header-align="center"
          prop="classId"
          label="星期一  2019-12-02"
        ></el-table-column>
        <el-table-column align="center" header-align="center" prop="class" label="星期二  2019-12-03"></el-table-column>
        <el-table-column
          align="center"
          header-align="center"
          prop="weekNum"
          label="星期三  2019-12-04"
        ></el-table-column>
        <el-table-column
          align="center"
          header-align="center"
          prop="teacherId"
          label="星期四  2019-12-05"
        ></el-table-column>
        <el-table-column align="center" header-align="center" prop="deptId" label="星期五  2019-12-06"></el-table-column>
        <el-table-column
          align="center"
          header-align="center"
          prop="remarkMsg"
          label="星期六  2019-12-07"
        ></el-table-column>
        <el-table-column align="center" header-align="center" prop="extId" label="星期日  2019-12-08"></el-table-column>
        <!-- <el-table-column fixed="right" label="操作" width="100">
          <template slot-scope="scope">
            <el-button @click="addorupdata(scope.row.id)" type="text" size="small">编辑</el-button>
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
    <!-- 新增，修改组件 -->
    <!-- <addOrUpdate v-if="!show" ref="addupdata" @clickBack="changeShow" @success="queryAbout"></addOrUpdate> -->
  </div>
</template>
<script>
// import addOrUpdate from "./addOrUpdate";
import { getPageListByParam } from "@/api/sam/classlist";

export default {
  props: {},
  components: {
    // addOrUpdate //组件
  },
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        termId: "", //学年学期id
        classId: "", //班级id
        weekNum: "", //周次
        class: "", //教室
        pageNum: 1, //当前页
        pagesArr: 50 //每页条数,默认50
      },
      studentArr: [], //数据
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
    // this.queryAbout();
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
      this.show = num;
    },
    // //删除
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
    // 查询
    async queryAbout() {
      //   this.listLoading = true;
      //   let res = await getPageListByParam(this.dataForm);
      //   setTimeout(() => {
      //     this.studentArr = res.data.data;
      //     this.listLoading = false;
      //   }, 10);
    },
    //查看课程排课汇总
    addorupdata(id) {
      // this.show = false;
      console.log("查看课程排课汇总");
      // console.log(id);
      // this.$nextTick(() => {
      //   this.$refs.addupdata.init(id);
      // });
    },
    // 查看教师排课汇总
    print() {
      console.log("查看教师排课汇总");
    },
    // 查看排课明细
    expor() {
      console.log("查看排课明细");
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