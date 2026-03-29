<template>
  <div class="student">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div v-if="show" class="student1">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="search-form--wrap" label-width="80px">
        <!-- 学校名称,证件类型,证件号码 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="学校名称:">
              <el-select v-model="dataForm.schoolId" placeholder="学校名称" clearable @change="changeSchoolId">
                <el-option
                  :label="item.name"
                  :value="item.value"
                  v-for="(item,index) in extIdNameArr"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="证件类型:">
              <el-select v-model="dataForm.certificateType" clearable placeholder="证件类型">
                <el-option
                  :label="item.name"
                  :value="item.value"
                  v-for="(item,index) in cardTypeArr"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="证件号码:">
              <el-input v-model="dataForm.certificateCode"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 姓名,学号,届次 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="姓名:">
              <el-input v-model="dataForm.studentName"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="学号:">
              <el-input v-model="dataForm.studentCode"></el-input>
            </el-form-item>
          </el-col>
           <el-col :span="8">
            <el-form-item label="班级:">
              <el-select v-model="dataForm.classId" clearable placeholder="班级">
                <el-option
                  :label="item.name"
                  :value="item.value"
                  v-for="(item,index) in classIdArr"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 年级,状态,查询按钮 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="状态:">
              <el-select v-model="dataForm.state" clearable placeholder="状态">
                <el-option
                  :label="item.name"
                  :value="item.value"
                  v-for="(item,index) in stateArr"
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
        border
        v-loading="listLoading"
      >
        <el-table-column align="center" header-align="center" prop="studentName" label="姓名"></el-table-column>
        <el-table-column align="center" header-align="center" prop="studentCode" label="学号"></el-table-column>
        <el-table-column align="center" header-align="center" prop="sexValue" label="性别"></el-table-column>
        <el-table-column align="center" header-align="center" prop="certificateType" label="证件类型"></el-table-column>
        <el-table-column align="center" header-align="center" prop="certificateCode" label="证件号码"></el-table-column>
        <el-table-column align="center" header-align="center" prop="studentPhone" label="联系电话"></el-table-column>
        <el-table-column align="center" header-align="center" prop="studentAddress" label="联系地址"></el-table-column>
        <el-table-column align="center" header-align="center" prop="className" label="班级"></el-table-column>
        <el-table-column align="center" header-align="center" prop="schoolName" label="学校名称"></el-table-column>
        <el-table-column align="center" header-align="center" prop="stateValue" label="状态"></el-table-column>
        <el-table-column align="center" fixed="right" label="操作" width="100">
          <template slot-scope="scope">
            <el-button @click="addorupdata(scope.row.studentId)" type="text" size="small">编辑</el-button>
            <el-button type="text" size="small" @click="remove(scope.row.studentId)">删除</el-button>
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
import { getPageListByParam,deleteData } from "@/api/eam/student";
import { getDropDownList, getConstantDownList } from "@/api/eam/select";
export default {
  props: {},
  components: {
    studentMessage
  },
  data() {
    return {
      dataForm: {
        schoolId: "", //学校名称
        certificateType: "", //证件类型
        certificateCode: "", //证件号码
        studentName: "", //姓名
        studentCode: "", //学号
        classId: "", //年级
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
      classIdArr: [], //班级
      stateArr: [], //状态
    };
  },
  computed: {},
  activated() {
    this.dicLists = [];
    this.queryAbout();
    this.show = true;
    this.extIdName();
  },
  methods: {
     //学校名称切换
      changeSchoolId(){
       
         //班级下拉框
        getDropDownList({"code":"eam_classes","id1":this.dataForm.schoolId}).then(res => {
          if (res && res.rsCode == "AAAAAAA") {
            let data = res.data;
            this.classIdArr = data;
          }
        });
      },
   //获取下拉框
     extIdName() {
      //获取学校名称
      getDropDownList({"code":"eam_schools"}).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data;
        }
      });
       //获取证件类型
      getDropDownList({"code":"eam_certificate_type"}).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.cardTypeArr = data;
        }
      });
      //状态下拉
      getConstantDownList({"code":"enabled"}).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.stateArr = data;
        }
      });
    },
    //回调改变show
    changeShow(num) {
      this.queryAbout();
      this.show = num;
    },
    //删除
    remove(id) {
      this.$confirm("确定删除该行吗？", "确认信息", {
        distinguishCancelAndClose: true,
        confirmButtonText: "确认",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        let arrid=[]
        arrid.push(id)
       deleteData({"studentIds":arrid}).then(res => {
          if (res.rsCode=== 'AAAAAAA') {
              this.queryAbout()
          }
        })
      })
    },
    // 查询
    async queryAbout() {
      this.listLoading = true;
      this.dataForm.pageNum = this.pageIndex;
      this.dataForm.pageSize = this.pageSize;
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