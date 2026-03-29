<template>
  <div class="autoClass">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <!-- 顶部form表单 -->
    <el-form :model="dataForm" class="demo-form-inline">
      <!-- 学校名称,学年学期,班级名称 -->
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
          <el-form-item label-width="120px">
            <el-button plain type="primary" @click="begin()">开始</el-button>
            <el-button plain type="primary" @click="over()">结束</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import { addData } from "@/api/sam/courseScheduleAuto";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  props: {},
  components: {},
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        termId: "" //学年学期id
      },
      termList: [], //学年学期
      extIdNameArr: [] //学校名称
    };
  },
  computed: {},
  methods: {
    //学校,学年学期
    TypeName() {
      getDataListByTypeArray({
        type: ["METHOD_SAM_SCHOOLLIST", "METHOD_SAM_TERMLIST"]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.termList = data.METHOD_SAM_TERMLIST;
        }
      });
    },
    //开始
    async begin() {
      let res = await addData(this.dataForm);
      let data = res.data;
      console.log(res);
      console.log("自动排课---开始");
    },
    //结束
    over() {
      console.log("自动排课--结束");
    }
  },
  created() {
    this.TypeName();
  },
  mounted() {}
};
</script>
<style scoped lang="">
</style>