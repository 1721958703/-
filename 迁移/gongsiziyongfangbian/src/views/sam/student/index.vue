<template>
  <div class="student">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div v-if="show" class="student1">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="search-form--wrap">
        <!-- 学校名称,证件类型,证件号码 -->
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
            <el-form-item label="证件类型:" label-width="120px">
              <el-select v-model="dataForm.cardType" placeholder="证件类型">
                <el-option
                  :label="item.dictValue"
                  :value="item.dictCode"
                  v-for="(item,index) in cardTypeArr"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="证件号码:" label-width="120px">
              <el-input v-model="dataForm.cardNumber"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 姓名,学号,届次 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="姓名:" label-width="120px">
              <el-input v-model="dataForm.studentName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="学号:" label-width="120px">
              <el-input v-model="dataForm.studentNumber"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="届次:" label-width="120px">
              <el-input v-model="dataForm.yearNumber"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 年级,状态,查询按钮 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="年级:" label-width="120px">
              <el-select v-model="dataForm.gradeName" placeholder="年级">
                <el-option
                  :label="item.name"
                  :value="item.name"
                  v-for="(item,index) in gradeIdArr"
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
        <el-table-column align="center" header-align="center" prop="studentName" label="姓名"></el-table-column>
        <el-table-column align="center" header-align="center" prop="studentNumber" label="学号"></el-table-column>
        <el-table-column align="center" header-align="center" prop="sex" label="性别"></el-table-column>
        <el-table-column align="center" header-align="center" prop="cardType" label="证件类型">
          <!-- <template v-slot="scope">
            <div>{{keyVal(scope.row.cardType)}}</div>
          </template>-->
        </el-table-column>
        <el-table-column align="center" header-align="center" prop="cardNumber" label="证件号码"></el-table-column>
        <el-table-column align="center" header-align="center" prop="nativePlace" label="籍贯"></el-table-column>
        <el-table-column align="center" header-align="center" prop="yearNumber" label="届次"></el-table-column>
        <el-table-column align="center" header-align="center" prop="gradeName" label="年级">
          <!-- <template v-slot="scope">
            <div>{{keyVal1(scope.row.gradeId)}}</div>
          </template>-->
        </el-table-column>
        <el-table-column align="center" header-align="center" prop="className" label="班级"></el-table-column>
        <el-table-column align="center" header-align="center" prop="schoolName" label="学校名称">
          <!-- <template v-slot="scope">
            <div>{{keyVal2(scope.row.extId)}}</div>
          </template>-->
        </el-table-column>
        <el-table-column align="center" header-align="center" prop="state" label="状态">
          <!-- <template v-slot="scope">
            <div>{{keyVal3(scope.row.state)}}</div>
          </template>-->
        </el-table-column>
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
    <studentMessage v-if="!show" ref="addupdata" @clickBack="changeShow"></studentMessage>
  </div>
</template>
<script>
import studentMessage from "./studentMessage";
import { getPageListByParam, getSelect } from "@/api/sam/student";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  props: {},
  components: {
    studentMessage
  },
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        cardType: "", //证件类型
        cardNumber: "", //证件号码
        studentName: "", //学生姓名
        studentNumber: "", //学号
        yearNumber: "", //届次
        gradeName: "", //年级
        state: "" //状态
      },
      pageIndex: 1,
      pageSize: 10,
      total: 0,
      studentArr: [], //数据
      show: true, //控制新增，编辑的显示
      id: "", //带走参数的id
      listLoading: false,
      extIdNameArr: [], //学校名称
      cardTypeArr: [], //证件类型
      gradeIdArr: [], //年级
      stateNameArr: [], //状态
      dicLists: [], //字典表
      // list: []
      map: {} //map字典表对象
    };
  },
  computed: {},
  activated() {
    this.dicLists = [];
    this.queryAbout();
    this.show = true;
    this.cardTypeName();
    this.gradeIdName();
    this.stateName();
  },
  methods: {
    // 修改table header的背景色
    tableHeaderColor({ rowIndex }) {
      if (rowIndex === 0) {
        return "background-color: #eee;";
      }
    },
    //获取证件类型,学校名称
    cardTypeName() {
      // let map = {};
      getDataListByTypeArray({
        type: ["SFZJLX", "MZ", "METHOD_SAM_SCHOOLLIST"]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.cardTypeArr = data.SFZJLX;
          this.cardTypeArr.unshift({ dictCode: "", dictValue: "全部" });
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.extIdNameArr.unshift({ dictCode: "", dictValue: "全部" });
          // this.dicLists.push(...data.SFZJLX, ...data.MZ);
          // // console.log(this.dicLists);
          // this.dicLists.forEach((item, index) => {
          //   if (!map[item.dictCode]) {
          //     map[item.dictCode] = item.dictValue;
          //   }
          // });
        }
        // this.map = map;
      });
    },
    // 获取年级
    gradeIdName() {
      getSelect("gradeId").then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.gradeIdArr = data;
          this.dicLists.gradeId = data;
        }
      });
    },
    //获取状态
    stateName() {
      getSelect("state").then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.stateNameArr = data;
          // this.dicLists.push(...data);
          this.dicLists.state = data;
        }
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
    // 查询
    async queryAbout() {
      this.listLoading = true;
      this.dataForm.pageNum = this.pageIndex;
      this.dataForm.pageCount = this.pageSize;
      let res = await getPageListByParam(this.dataForm);
      this.listLoading = false;
      // console.log(res);
      if (res && res.rsCode == "AAAAAAA") {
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