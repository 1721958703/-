<template>
  <div>
    <!-- 头部标题 -->
    <titleBar :title="addForm.id ? '修改学期管理':'新增学期管理'  "></titleBar>
    <el-form
      :model="addForm"
      :rules="rules"
      ref="addForm"
      class="demo-form-inline"
      label-position="right"
      label-width="100px"
    >
      <!-- 学校名称，开始年份，结束年份 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="学校名称:" prop="schoolName">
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
          <el-form-item label="开始年份:" prop="startYear">
            <el-date-picker
              v-model="addForm.startYear"
              type="year"
              placeholder="选择年份"
              format="yyyy"
              value-format="yyyy"
            ></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="结束年份:" prop="endYear">
            <el-date-picker
              v-model="addForm.endYear"
              type="year"
              placeholder="选择年份"
              format="yyyy"
              value-format="yyyy"
            ></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 学期，学年学期，开始日期: -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="学期:" prop="name">
            <el-select v-model="addForm.name" placeholder="请选择学期">
              <el-option label="1" value="1"></el-option>
              <el-option label="2" value="2"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="学年学期:" prop="termNum">
            <el-input v-model="addForm.termNum"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="开始日期:" prop="startTime">
            <el-date-picker
              v-model="addForm.startTime"
              type="date"
              placeholder="选择日期"
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd"
            ></el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 结束日期，周数，备注 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="结束日期:" prop="endTime">
            <el-date-picker
              v-model="addForm.endTime"
              type="date"
              placeholder="选择日期"
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd"
            ></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="周数:" prop="weekNum">
            <el-input v-model="addForm.weekNum"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="备注:" prop="remarkMsg">
            <el-input type="textarea" v-model="addForm.remarkMsg" rows="1"></el-input>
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
import { getDataById, addData, updateData } from "@/api/sam/term";
import { assignment } from "@/utils/publicMethod";
import { getDataListByTypeArray } from "@/api/common/dicLists";
export default {
  data() {
    return {
      dialogFormVisible: false,
      addForm: {
        id: "",
        extId: "", //学校名称
        startYear: "", //开始年份
        endYear: "", //结束年份
        name: "", //学期名称
        termNum: "", //学年学期
        startTime: "", //开始时间
        endTime: "", //结束时间
        weekNum: "", //周数
        remarkMsg: "" //备注信息
      },
      termList: [], //学期
      extIdNameArr: [], //学校名称
      rules: {
        startYear: [
          { required: true, message: "请填写开始年份", trigger: "change" }
        ],
        endYear: [
          { required: true, message: "请填写结束年份", trigger: "change" }
        ],
        startTime: [
          { required: true, message: "请填写开始日期", trigger: "change" }
        ],
        endTime: [
          { required: true, message: "请填写结束日期", trigger: "change" }
        ],
        weekNum: [{ required: true, message: "请填写周数", trigger: "blur" }]
      }
    };
  },
  created() {
    this.TypeName();
  },
  methods: {
    //根据id获取数据
    async init(id) {
      this.addForm.id = id || "";
      //id存在为编辑
      if (this.addForm.id) {
        let res = await getDataById({ id: this.addForm.id });
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          assignment(this.addForm, data);
        }
      } else {
        //id不存在为新增
        assignment(this.addForm, {});
      }
    },
    //获取学校名称,学期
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
    //提交正则校验
    async submit(formName) {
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
    async change() {
      let res = await updateData(this.addForm);
      let data = res.data;
      if (res && res.rsCode == "AAAAAAA") {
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
