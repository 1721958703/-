<template>
  <div class="textbook">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div class="textbook1" v-if="show">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="demo-form-inline search-form--wrap" label-width="80px">
        <!-- 学校名称,教材名称,出版社 -->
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
            <el-form-item label="教材名称:">
              <el-input v-model="dataForm.textbook"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="出版社:">
              <el-input v-model="dataForm.press"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 教材版本,状态，查询按钮-->
        <el-row>
          <el-col :span="8">
            <el-form-item label="教材版本:">
              <el-select v-model="dataForm.versionName" placeholder="教材版本">
                <el-option
                  :label="item.dictValue"
                  :value="item.dictValue"
                  v-for="(item,index) in jcArr"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="状态:">
              <el-select v-model="dataForm.state" placeholder="请选择状态">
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
        <el-table-column prop="textbookCode" header-align="center" align="center" label="教材编码"></el-table-column>
        <el-table-column prop="textbook" header-align="center" align="center" label="教材名称"></el-table-column>
        <el-table-column prop="isbn" header-align="center" align="center" label="国际标准书号"></el-table-column>
        <el-table-column prop="press" header-align="center" align="center" label="出版社"></el-table-column>
        <el-table-column prop="versionNum" header-align="center" align="center" label="版次"></el-table-column>
        <el-table-column prop="versionName" header-align="center" align="center" label="教材版本">
          <!-- <template v-slot="scope">
            <div>{{keyVal1(scope.row.versionName)}}</div>
          </template>-->
        </el-table-column>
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
import { getPageListByParam } from "@/api/sam/textbook";
import { getDataListByTypeArray } from "@/api/common/dicLists";
export default {
  components: {
    addOrUpdate
  },
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        textbook: "", //教材名称
        press: "", //出版社
        versionName: "", //教材版本
        state: "" //状态
      },
      studentArr: [],
      listLoading: false,
      pageIndex: 1,
      pageSize: 10,
      total: 0,
      jcArr: [], //教材版本
      dicLists: {}, //字典表
      map: {},
      show: true, //控制v-if
      extIdNameArr: [], //学校名称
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
    tableHeaderColor({ row, column, rowIndex, columnIndex }) {
      if (rowIndex === 0) {
        return "background-color: #ccc;text-align: center;";
      }
    },
    //获取教材版本,学校名称
    TypeName() {
      // let map = {};
      getDataListByTypeArray({
        type: ["TEXTBOOK", "METHOD_SAM_SCHOOLLIST"]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.jcArr = data.TEXTBOOK;
          // this.dicLists.push(...data.TEXTBOOK);
          this.jcArr.unshift({ dictCode: "", dictValue: "全部" });
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.extIdNameArr.unshift({ dictCode: "", dictValue: "全部" });
          // this.dicLists.forEach((item, index) => {
          //   if (!map[item.dictCode]) {
          //     map[item.dictCode] = item.dictValue;
          //   }
          // });
        }
        // this.map = map;
      });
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
      console.log("textbook打印预览");
    },
    // 导出excel
    expor() {
      console.log("textbook导出excel");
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
.term .el-date-editor.el-input,
.el-date-editor.el-input__inner {
  width: 100%;
}
</style>