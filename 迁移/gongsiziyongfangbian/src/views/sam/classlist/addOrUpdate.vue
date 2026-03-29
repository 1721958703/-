<template>
  <div>
    <!-- 头部标题 -->
    <titleBar title="公共时间段设置"></titleBar>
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
              <el-option label="北京市海淀区实验小学" value="北京市海淀区实验小学"></el-option>
              <el-option label="北京市朝阳区实验小学" value="北京市朝阳区实验小学"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="学年学期:" label-width="120px">
            <el-select v-model="addForm.termId" placeholder="学年学期">
              <el-option label="居民身份证" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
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
            <el-time-picker
              v-model="addForm.startTime"
              :picker-options="{
                selectableRange: '00:00:00 - 24:00:00'
                }"
              placeholder="任意时间点"
            ></el-time-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="结束时间:" label-width="120px">
            <el-time-picker
              v-model="addForm.endTime"
              :picker-options="{
                selectableRange: '00:00:00 - 24:00:00'
                }"
              placeholder="任意时间点"
            ></el-time-picker>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <!-- 提交,取消 -->
    <el-row>
      <div style="text-align:right;">
        <el-button type="primary" @click="submit">提交</el-button>
        <el-button @click="cancel">取消</el-button>
      </div>
    </el-row>
  </div>
</template>
<script>
import { getDataById, addData, updateData } from "@/api/sam/classlist";
import { assignment } from "@/utils/publicMethod";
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
      }
    };
  },
  methods: {
    //根据id获取数据
    // async init(id) {
    //   this.addForm.id = id || "";
    //   //id存在为编辑
    //   if (this.addForm.id) {
    //     let res = await getDataById(this.addForm.id);
    //     let data = res.data;
    //     assignment(this.addForm, data);
    //   } else {
    //     //id不存在为新增
    //     assignment(this.addForm, {});
    //   }
    // },
    //提交正则校验
    async submit(formclasstype) {
      this.$refs["addForm"].validate(valid => {
        if (valid) {
          if (this.addForm.id) {
            //更改的时候
            this.change();
          } else {
            //新添加的时候
            this.add();
          }
        } else {
          return false;
        }
      });
    },
    //添加
    async add() {
      let res = await addData(this.addForm);
      let data = res.data;
      console.log(res);
      if (res.code == 200) {
        this.$notify({
          title: "成功",
          message: "新增成功",
          type: "success"
        });
        this.$emit("clickBack", true);
      }
    },
    //修改
    async change() {
      let res = await updateData(this.addForm);
      let data = res.data;
      console.log(res);
      if (res.code == 200) {
        this.$notify({
          title: "成功",
          message: "修改成功",
          type: "success"
        });
        this.$emit("clickBack", true);
      }
    },
    //返回
    cancel() {
      this.$emit("clickBack", true);
    }
  }
};
</script>
