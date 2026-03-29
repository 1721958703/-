<template>
  <div>
    <!-- 头部标题 -->
    <titleBar :title="addForm.id?'修改公共时间段信息':'新增公共时间段信息'"></titleBar>
    <el-form
      :model="addForm"
      ref="addForm"
      class="demo-form-inline"
      label-position="right"
      label-width="100px"
    >
      <!-- 学校名称,学年学期,时间段名称 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="学校名称:" label-width="120px">
            <el-select v-model="addForm.extId" placeholder="学校名称">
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
            <el-select v-model="addForm.termId" placeholder="学年学期">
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
          <el-form-item label="时间段名称" label-width="120px">
            <el-input v-model="addForm.timePag"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 开始时间,结束时间 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="开始时间:" label-width="120px">
            <el-time-picker v-model="addForm.startTime" placeholder="任意时间点" value-format="hh-mm"></el-time-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="结束时间:" label-width="120px">
            <el-time-picker v-model="addForm.endTime" placeholder="任意时间点" value-format="hh-mm"></el-time-picker>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <!-- 提交,取消 -->
    <el-row>
      <div style="text-align:right;">
        <el-button type="primary" @click="submit">提交</el-button>
        <el-button @click="cancel">返回</el-button>
      </div>
    </el-row>
  </div>
</template>
<script>
import { getDataById, addData, updateData } from "@/api/sam/timeTable";
import { assignment } from "@/utils/publicMethod";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  data() {
    return {
      dialogFormVisible: false,
      addForm: {
        id: "",
        extId: "", //学校名称
        termId: "", //学年学期id
        timePag: "", //时间段名称
        startTime: "", //开始时间
        endTime: "" //结束时间
      },
      termList: [], //学年学期
      extIdNameArr: [], //学校名称
      dicLists: [] //字典表
    };
  },
  activated() {},
  methods: {
    //根据id获取数据
    async init(id) {
      this.addForm.id = id || "";
      //id存在为编辑
      if (this.addForm.id) {
        let res = await getDataById(this.addForm.id);
        let data = res.data;
        if (res && res.rsCode == "AAAAAAA") {
          assignment(this.addForm, data);
        }
      } else {
        //id不存在为新增
        assignment(this.addForm, {});
      }
    },
    //提交
    async submit() {
      if (this.addForm.id) {
        this.update(); //更新
      } else {
        this.add(); //新增
      }
    },
    //添加
    async add() {
      let res = await addData(this.dataForm);
      let data = res.data;
      // console.log(res);
      if (res && res.rsCode == "AAAAAAA") {
        this.$notify({
          title: "成功",
          message: "新增成功",
          type: "success"
        });
        this.$emit("clickBack", true);
      }
    },
    //修改
    async update() {
      let res = await updateData(this.dataForm);
      let data = res.data;
      // console.log(res);
      if (res && res.rsCode == "AAAAAAA") {
        this.$notify({
          title: "成功",
          message: "修改成功",
          type: "success"
        });
        this.$emit("clickBack", true);
      }
    },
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
    //返回
    cancel() {
      this.$emit("clickBack", true);
    }
  },
  created() {
    this.TypeName();
  }
};
</script>
