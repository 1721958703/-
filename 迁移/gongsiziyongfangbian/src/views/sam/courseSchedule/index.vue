<template>
  <div class="classlist">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div v-if="show==1" class="classlist1">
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
        <!-- 教室,,查询按钮 -->
        <el-row>
          <el-col :span="8">
            <el-form-item label="教室:" label-width="120px">
              <el-select v-model="dataForm.class" placeholder="教室">
                <el-option
                  :label="item.dictValue"
                  :value="item.dictCode"
                  v-for="(item,index) in jslxArr"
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
              <el-button plain type="primary" @click="addorupdata">查看课程排课汇总</el-button>
              <el-button plain type="primary" @click="print">查看教师排课汇总</el-button>
              <el-button plain type="primary" @click="expor">查看排课明细</el-button>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <!-- 表格 -->
      <timeTableDay></timeTableDay>
      <tabCom :dataArr1="studentArr" @toChange="change"></tabCom>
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
    <!-- 组件 -->
    <changeCourse v-if="show==2" ref="addOrUpdate" :Id1="changId" @clickBack="changeShow"></changeCourse>
    <checkCourse v-if="show==3"></checkCourse>
    <checkMent v-if="show==4"></checkMent>
    <checkTeacher v-if="show==5"></checkTeacher>
  </div>
</template>
<script>
import changeCourse from "./changeCourse";
import checkCourse from "./checkCourse";
import checkMent from "./checkMent";
import checkTeacher from "./checkTeacher";
import tabCom from "@/views/com-demo/table-reset/index";
import timeTableDay from "@/views/sam/module/timeTableDay.vue";
import { getPageListByParam } from "@/api/sam/courseSchedule";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  props: {},
  components: {
    changeCourse, //修改排课信息
    checkCourse, //查看排课明细
    checkMent, //查看课程排课汇总
    checkTeacher, //修改教师排课汇总
    timeTableDay, //日期组件
    tabCom //课程表格组件
  },
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        termId: "", //学年学期id
        weekNum: "", //周次
        class: "" //教室
      },
      studentArr: [], //数据
      extIdNameArr: [], //学校名称
      jslxArr: [], //教室
      termList: [], //学年学期
      pageIndex: 1,
      pageSize: 10,
      total: 0,
      show: 1, //控制新增，编辑的显示
      id: "", //带走参数的id
      changId: "", //修改排课信息Id
      listLoading: false
    };
  },
  computed: {},
  activated() {
    this.queryAbout();
    this.TypeName();
    this.show = 1;
  },
  methods: {
    //学校,学年学期,教室类型
    TypeName() {
      getDataListByTypeArray({
        type: ["METHOD_SAM_SCHOOLLIST", "METHOD_SAM_TERMLIST", "JSLX"]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.extIdNameArr.unshift({ dictCode: "", dictValue: "全部" });
          this.jslxArr = data.JSLX;
          this.jslxArr.unshift({ dictCode: "", dictValue: "全部" });
          this.termList = data.METHOD_SAM_TERMLIST;
          this.termList.unshift({ dictCode: "", dictValue: "全部" });
        }
      });
    },
    // 修改table header的背景色
    tableHeaderColor({ rowIndex }) {
      if (rowIndex === 0) {
        return "background-color: #eee;";
      }
    },
    //回调改变show
    changeShow(num) {
      this.queryAbout();
      this.TypeName();
      this.show = 1;
    },
    // 查询
    async queryAbout() {
      this.listLoading = true;
      this.dataForm.pageNum = this.pageIndex;
      this.dataForm.pageCount = this.pageSize;
      let res = await getPageListByParam(this.dataForm);
      this.listLoading = false;
      if (res && res.rsCode == "AAAAAAA") {
        this.studentArr = res.data.list;
      }
    },
    // 修改星期下面的课程，修改排课信息
    change(id) {
      this.changId = id;
      this.show = 2;
    },
    //查看课程排课汇总
    addorupdata(id) {
      this.show = 4;
      console.log("查看课程排课汇总");
      // console.log(id);
      // this.$nextTick(() => {
      //   this.$refs.addupdata.init(id);
      // });
    },
    // 查看教师排课汇总
    print() {
      this.show = 5;
      console.log("查看教师排课汇总");
    },
    // 查看排课明细
    expor() {
      this.show = 3;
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