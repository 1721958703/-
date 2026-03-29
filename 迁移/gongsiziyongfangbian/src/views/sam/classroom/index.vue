<template>
  <div class="classroom">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div class="classroom1" v-if="btnShow">
      <!-- 首部标题 -->
      <titleBar></titleBar>
      <!-- 顶部form表单 -->
      <el-form :model="formInline" class="demo-form-inline" label-width="90px">
        <!-- 学校名称,校区名称,教室类型 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="学校名称:">
              <el-select v-model="formInline.extId" placeholder="请选择学校名称">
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
            <el-form-item label="校区名称:">
              <el-select v-model="formInline.campusId" placeholder="请选择校区名称">
                <el-option label="全部" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="教室类型:">
              <el-select v-model="formInline.type" placeholder="请选择教室类型">
                <el-option
                  :label="item.dictValue"
                  :value="item.dictCode"
                  v-for="(item,index) in classroomType"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!--教学楼名称 ,教室名称,状态 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="教学楼名称:">
              <el-input v-model="formInline.buildingName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="教室名称:">
              <el-input v-model="formInline.classroom"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="状态:">
              <el-select v-model="formInline.state" placeholder="请选择状态">
                <el-option label="全部" value></el-option>
                <el-option label="可用" value="0"></el-option>
                <el-option label="禁用" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 查询按钮 -->
        <el-row>
          <el-col :span="24">
            <div style="text-align:right;">
              <el-button plain type="primary" @click="queryAbout">查询</el-button>
            </div>
          </el-col>
        </el-row>
        <!-- button按钮区 -->
        <el-row style="margin:10px 0;">
          <el-col :span="12">
            <el-button plain type="primary" @click="newAdd()">新增</el-button>
            <el-button plain type="primary" @click="batchImport">批量导入</el-button>
            <el-button plain type="primary" @click="downloadTemplate">下载模板</el-button>
          </el-col>
          <el-col :span="12">
            <div style="text-align:right;">
              <el-button plain type="primary" @click="printPreview">打印预览</el-button>
              <el-button plain type="primary" @click="exportExcel">导出EXCEL</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <!-- 表格组件 -->
      <div id="print">
        <el-table
          :data="studentArr"
          :header-cell-style="tableHeaderColor"
          border
          v-loading="listLoading"
        >
          <el-table-column align="center" header-align="center" prop="campusName" label="校区名称"></el-table-column>
          <el-table-column align="center" header-align="center" prop="buildingName" label="教学楼名称"></el-table-column>
          <el-table-column align="center" header-align="center" prop="classroom" label="教室名称"></el-table-column>
          <el-table-column align="center" header-align="center" prop="type" label="教室类型">
            <!-- <template v-slot="scope">
              <div>{{keyVal(scope.row.type)}}</div>
            </template>-->
          </el-table-column>
          <el-table-column align="center" header-align="center" prop="floor" label="所在楼层"></el-table-column>
          <el-table-column align="center" header-align="center" prop="squareMeasure" label="面积（平米）"></el-table-column>
          <el-table-column align="center" header-align="center" prop="seatNum" label="座位数"></el-table-column>
          <el-table-column align="center" header-align="center" prop="extName" label="学校名称"></el-table-column>
          <el-table-column align="center" header-align="center" prop="state" label="状态">
            <!-- <template v-slot="scope">
              <div>{{keyVal1(scope.row.state)}}</div>
            </template>-->
          </el-table-column>
          <el-table-column label="操作" style="text-align:center;">
            <template slot-scope="scope">
              <el-button @click="newAdd(scope.row.id)" type="text" size="small">编辑</el-button>
              <!-- <el-button type="text" size="small" @click="remove(scope.row)">删除</el-button> -->
            </template>
          </el-table-column>
        </el-table>
      </div>
      <!-- 分页 -->
      <el-pagination
        @size-change="sizeChangeHandle"
        @current-change="currentChangeHandle"
        :current-page.sync="pageIndex"
        :page-sizes="[10,20,50,100]"
        :page-size="pageSize"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper"
      ></el-pagination>
    </div>
    <!-- 新增弹出框 -->
    <addOrUpdate v-if="!btnShow" ref="addOrUpdate" @clickBack="changeShow" @success="queryAbout"></addOrUpdate>
  </div>
</template>
<script>
import addOrUpdate from "./addOrUpdate";
import { getPageListByParam } from "@/api/sam/classroom";
import { getSelect } from "@/api/sam/student";
import { getDataListByTypeArray } from "@/api/common/dicLists";
export default {
  components: {
    addOrUpdate
  },
  data() {
    return {
      formInline: {
        extId: "", //学校名称
        campusId: "", //校区名称
        type: "", //教室类型
        buildingName: "", //教学楼名称
        state: "", //状态
        classroom: "" //教室名称
      },
      btnShow: true,
      extIdNameArr: [], //学校名称
      studentArr: [],
      classroomType: [], //教室类型
      dicLists: [],
      map: {}, //字典表对象
      pageIndex: 1,
      pageSize: 10,
      total: 0,
      listLoading: false
    };
  },
  computed: {},
  activated() {
    this.queryAbout();
    this.TypeName();
    this.show = true;
  },
  methods: {
    // 查询
    async queryAbout() {
      this.listLoading = true;
      this.formInline.pageNum = this.pageIndex;
      this.formInline.pageCount = this.pageSize;
      let res = await getPageListByParam(this.formInline);
      this.listLoading = false;
      if (res && res.rsCode == "AAAAAAA") {
        this.total = res.data.totalCount;
        this.studentArr = res.data.list;
      }
    },
    //获取教室类型,
    TypeName() {
      // let map = {};
      getDataListByTypeArray({ type: ["JSLX", "METHOD_SAM_SCHOOLLIST"] }).then(
        res => {
          if (res && res.rsCode == "AAAAAAA") {
            let data = res.data;
            this.classroomType = data.JSLX;
            this.classroomType.unshift({ dictCode: "", dictValue: "全部" });
            this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
            this.extIdNameArr.unshift({ dictCode: "", dictValue: "全部" });
            // this.dicLists.push(...data.SFZJLX);
            // this.dicLists.forEach((item, index) => {
            //   if (!map[item.dictCode]) {
            //     map[item.dictCode] = item.dictValuse;
            //   }
            // });
          }
          // this.map = map;
        }
      );
    },
    // 新增和修改
    newAdd(id) {
      this.btnShow = false;
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id);
      });
    },
    //回调改变show
    changeShow(num) {
      this.queryAbout();
      this.btnShow = num;
    },
    // 修改table header的背景色
    tableHeaderColor({ row, column, rowIndex, columnIndex }) {
      if (rowIndex === 0) {
        return "background-color: #ccc;text-align: center;";
      }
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
    // 批量导入
    batchImport() {
      console.log("批量导入");
    },
    //下载模板
    downloadTemplate() {
      console.log("下载模板");
    },
    // 打印预览
    printPreview() {
      console.log("打印预览");
      var print = document.getElementById("print");
      var newContent = print.innerHTML;
      var oldContent = document.body.innerHTML;
      document.body.innerHTML = newContent;
      document.getElementsByTagName("body")[0].style.zoom = 0.92;
      window.print();
      window.location.reload();
      //将原有页面还原到页面
      document.body.innerHTML = oldContent;
      return false;
    },
    // 导出excel
    exportExcel() {
      console.log("导出excel");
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
.classroom .el-table th {
  background-color: #f5f7fa !important;
  text-align: center;
}
.classroom .el-table--enable-row-transition .el-table__body td {
  text-align: center;
}
.classroom .el-select {
  width: 100%;
}
</style>