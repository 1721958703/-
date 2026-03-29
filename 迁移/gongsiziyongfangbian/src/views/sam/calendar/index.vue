<template>
  <div class="calendar">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <div class="calendar1">
      <!-- 顶部form表单 -->
      <el-form :model="dataForm" class="demo-form-inline search-form--wrap" label-width="80px">
        <!-- 学校名称,学年学期,月份 -->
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
            <el-form-item label="月份:">
              <el-select v-model="dataForm.month" placeholder="月份">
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
        <br />
        <!-- 日历表格 -->
        <el-row>
          <el-col :span="24">
            <table class="table">
              <tr>
                <th v-for="(item,index) in weekS" :key="index">{{item.title}}</th>
              </tr>
            </table>
          </el-col>
          <el-col :span="24"></el-col>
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
        <!-- 日期，星期 ，单选-->
        <el-row>
          <el-col :span="8">
            <el-form-item label="日期:">
              <el-date-picker
                v-model="dataForm.markDate"
                type="date"
                placeholder="选择日期"
                format="yyyy-MM-dd"
                value-format="yyyy-MM-dd"
              ></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="星期:">
              <el-input v-model="dataForm.week"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label-width="80px">
              <el-radio v-model="dataForm.radio" label="1">默认</el-radio>
              <el-radio v-model="dataForm.radio" label="2">休假</el-radio>
              <el-radio v-model="dataForm.radio" label="3">学习</el-radio>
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
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        termId: "", //学年学期
        month: "", //月份
        markDate: "", //日期
        radio: "", //单选
        week: "" //星期
      },
      studentArr: [],
      weekS: [
        {
          title: "周"
        },
        {
          title: "星期一"
        },
        {
          title: "星期二"
        },
        {
          title: "星期三"
        },
        {
          title: "星期四"
        },
        {
          title: "星期五"
        },
        {
          title: "星期六"
        },
        {
          title: "星期日"
        }
      ], //星期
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
    // this.TypeName();
    this.getDay();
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
      console.log("返回");
    },
    // 111
    getDay() {
      var dayCount;
      let now = new Date(2020, 4);
      dayCount = now.getDate();
      console.log(dayCount);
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
.is-selected {
  color: #1989fa;
}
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
.table {
  width: 100%;
  height: 50px;
  margin-bottom: -4px;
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
      border: 1px solid #ccc;
    }
  }
}
</style>
