<template>
  <div class="calendar">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div class="calendar1" v-if="show">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="demo-form-inline search-form--wrap" label-width="80px">
        <!-- 学校名称,学年学期,班级 -->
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
            <el-form-item label="班级:">
              <el-select v-model="dataForm.className" placeholder="班级">
                <el-option label="1" value="1"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!--查询按钮-->
        <el-row>
          <el-col :span="24">
            <div style="text-align:right;">
              <el-button plain type="primary" @click="queryAbout">查询</el-button>
            </div>
          </el-col>
        </el-row>
        <!-- 表格 -->
        <el-row>
          <el-col :span="24">
            <table class="courseTable">
              <tr>
                <th v-for="(item,index) in studentArr" :key="index">{{item.week}}</th>
              </tr>
              <tr v-for="(item,index) in weekArr" :key="index">
                <td>{{item.orderNum}}</td>
                <td
                  v-for="(item1,index1) in item.list"
                  :key="index1"
                  @click="tochange(item1)"
                >{{item1.courseName}}</td>
              </tr>
            </table>
          </el-col>
        </el-row>
      </el-form>
    </div>
    <!-- 组件 -->
    <Change v-if="!show" :changeId="id" @clickBack="changeShow"></Change>
  </div>
</template>
<script>
import Change from "./change";
import { getPageListByParam } from "@/api/sam/courseScheduleInit";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  components: {
    Change
  },
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        termId: "", //学年学期
        className: "" //班级名称
      },
      studentArr: [
        {
          week: "节次\\星期"
        },
        {
          week: "星期一"
        },
        {
          week: "星期二"
        },
        {
          week: "星期三"
        },
        {
          week: "星期四"
        },
        {
          week: "星期五"
        }
      ],
      show: true, //控制
      id: "", //
      weekArr: [], //课程
      extIdNameArr: [], //学校名称
      termList: [] //学年学期
    };
  },
  activated() {
    this.queryAbout();
    this.TypeName();
    this.show = true;
  },
  computed: {},
  methods: {
    // 查询
    async queryAbout() {
      let res = await getPageListByParam(this.dataForm);
      if (res && res.rsCode == "AAAAAAA") {
        let data = res.data.list;
        this.weekArr = data;
      }
    },
    //回调改变show
    changeShow(num) {
      this.queryAbout();
      this.show = num;
    },
    //点击进行改变
    tochange(item) {
      // console.log(item);
      this.id = item.id;
      this.show = false;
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
.courseTable {
  width: 100%;
  height: 50px;
  border-right: 1px solid #ccc;
  border-bottom: 1px solid #ccc;
  tr {
    width: 100%;
    height: 50px;
    display: flex;
    align-items: center;
    td,
    th {
      font-size: 15px;
      height: 100%;
      line-height: 50px;
      flex: 1;
      text-align: center;
      border-left: 1px solid #ccc;
      border-top: 1px solid #ccc;
    }
  }
}
</style>
