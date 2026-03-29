<template>
  <div class="timeTable">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div v-if="show" class="timeTable1">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="demo-form-inline">
        <!-- 学校名称,学年学期,周次 -->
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
                  :label="item.dictValue"
                  :value="item.dictCode"
                  v-for="(item,index) in termList"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="周次:" label-width="120px">
              <el-select v-model="dataForm.weekNum" placeholder="周次">
                <el-option label="14周" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 班级名称,部门,教师姓名 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="班级名称" label-width="120px">
              <el-select v-model="dataForm.classId" placeholder="班级名称">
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
            <el-form-item label="部门:" label-width="120px">
              <el-select v-model="dataForm.deptId" placeholder="部门">
                <el-option label="甲" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="教师姓名:" label-width="120px">
              <el-select v-model="dataForm.teacherId" placeholder="教师姓名">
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
        <!-- 教室,多选按钮,,查询按钮 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="教室:" label-width="120px">
              <el-select v-model="dataForm.courseId" placeholder="教室">
                <el-option
                  :label="item.dictValue"
                  :value="item.dictCode"
                  v-for="(item,index) in jsArr"
                  :key="index"
                ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label-width="50px">
              <el-checkbox-group v-model="checkList">
                <el-checkbox label="显示班级"></el-checkbox>
                <el-checkbox label="显示教室"></el-checkbox>
                <el-checkbox label="显示教师"></el-checkbox>
              </el-checkbox-group>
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
              <el-button plain type="primary" @click="addorupdata()">公共时间段设置</el-button>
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
      <!-- 表格 -->
      <timeTableDay></timeTableDay>
      <tabCom @monChange="addorupdata" :dataArr1="dataArr"></tabCom>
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
import tabCom from "@/views/com-demo/table-reset/index";
import timeTableDay from "@/views/sam/module/timeTableDay.vue";
import {
  getPageListByParam,
  exportData,
  getDay,
  timeTableConfig
} from "@/api/sam/timeTable";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  props: {},
  components: {
    addOrUpdate, //组件
    timeTableDay, //日期组件
    tabCom //课程表格组件
  },
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        termId: "", //学年学期id
        classId: "", //班级id
        weekNum: "", //周次
        courseId: "", //课程id
        deptId: "", //部门
        teacherId: "", //教师id
        state: "", //状态
        remarkMsg: "" //备注
      },
      extIdNameArr: [], //学校名称
      teacherList: [], //教师姓名
      jsArr: [], //教室
      termList: [], //学年学期
      classList: [], //班级
      studentArr: [], //数据
      checkList: [],
      pageIndex: 1,
      pageSize: 10,
      total: 0,
      show: true, //控制新增，编辑的显示
      id: "", //带走参数的id
      listLoading: false,
      data: [], //获取普通时间段
      data2: [], //获取公共时间段
      dataArr: [], //课程时间段渲染列表
      dicLists: [] //字典表
    };
  },
  computed: {},
  activated() {},
  methods: {
    // 修改table header的背景色
    tableHeaderColor({ rowIndex }) {
      if (rowIndex === 0) {
        return "background-color: #eee;";
      }
    },
    //回调改变show
    changeShow(num) {
      this.queryAbout();
      this.show = num;
    },
    // 查询
    async queryAbout() {
      this.listLoading = true;
      this.dataForm.pageNum = this.pageIndex;
      this.dataForm.pageCount = this.pageSize;
      let res = await getPageListByParam(this.dataForm);
      let data = res.data;
      this.listLoading = false;
      if (res.rsCode == "AAAAAAA") {
        this.total = res.data.totalCount;
        this.studentArr = res.data.list;
      }
    },
    //学校,教室,教师姓名,学年学期,班级
    TypeName() {
      getDataListByTypeArray({
        type: [
          "METHOD_SAM_SCHOOLLIST",
          "METHOD_SAM_CLASSROOM",
          "METHOD_SAM_TEACHERLIST",
          "METHOD_SAM_TERMLIST",
          "METHOD_SAM_CLASSLIST"
        ]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.extIdNameArr.unshift({ dictCode: "", dictValue: "全部" });
          this.jsArr = data.METHOD_SAM_CLASSROOM;
          this.jsArr.unshift({ dictCode: "", dictValue: "全部" });
          this.classList = data.METHOD_SAM_CLASSLIST;
          this.classList.unshift({ dictCode: "", dictValue: "全部" });
          this.teacherList = data.METHOD_SAM_TEACHERLIST;
          this.teacherList.unshift({ dictCode: "", dictValue: "全部" });
          this.termList = data.METHOD_SAM_TERMLIST;
          this.termList.unshift({ dictCode: "", dictValue: "全部" });
        }
      });
    },
    //公共时间段设置
    addorupdata(id) {
      this.show = false;
      this.$nextTick(() => {
        this.$refs.addupdata.init(id);
      });
    },
    // 打印预览
    print() {
      console.log("timeTable打印预览");
    },
    // 导出excel
    async expor() {
      console.log("timeTable导出excel");
      let res = await exportData();
      let data = res.data;
      console.log(res);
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
    },

    fnConcatArr() {
      // 遍历公共时间段
      var deepCloneData = JSON.parse(JSON.stringify(this.data));
      this.data2.forEach(commonItem => {
        commonItem.type = "common";
        this.fnInsertItem(commonItem, deepCloneData);
      });
      this.dataArr = deepCloneData;
    },
    // 遍历课表时间段
    fnInsertItem(commonItem, deepCloneData) {
      var length = this.data.length || 0;
      for (var i = 0; i < length; i++) {
        var hasInsert = false;
        var item = this.data[i];
        //获取课表时间段的 开始时间
        var itemStartTime = (item.time && item.time.split("-")[0]) || "";
        var commonHourTime = commonItem.startTime;
        // console.log(commonHourTime, itemStartTime);
        // 公共时间段的 结束时间 > 课表时间的 开始时间 则在之前插入
        if (commonHourTime <= itemStartTime) {
          deepCloneData.splice(i, 0, commonItem);
          hasInsert = true;
          return;
        }
      }
      if (!hasInsert) {
        deepCloneData.push(commonItem);
      }
    },
    //获取公共时间段
    async getConcatArr() {
      let res = await timeTableConfig();
      if (res.rsCode == "AAAAAAA") {
        let data = res.data;
        this.data2 = data;
      }
    },
    //获取普通时间段
    async getCanArr() {
      let res = await getPageListByParam();
      if (res.rsCode == "AAAAAAA") {
        let data = res.data;
        this.data = data;
      }
    }
  },
  async created() {
    this.queryAbout();
    this.TypeName();
    await this.getConcatArr();
    await this.getCanArr();
    this.fnConcatArr();
    this.show = true;
  },
  activated() {},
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