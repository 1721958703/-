<template>
  <div class="courseAdd">
    <!-- 头部标题 -->
    <titleBar :title="addForm.id ? '修改班级管理':'新增班级管理'"></titleBar>
    <el-form
      :model="addForm"
      :rules="rules"
      ref="addForm"
      label-width="120px"
      class="demo-ruleForm"
    >
      <!-- 学校名称,班级编码 ,班级名称-->
      <el-row>
        <el-col :span="8">
          <el-form-item label="学校名称:" prop="extId">
            <el-select v-model="addForm.extId" placeholder="请选择学校名称">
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
          <el-form-item label="班级编码:" prop="classCode">
            <el-input v-model="addForm.classCode"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="班级名称:" prop="className">
            <el-input v-model="addForm.className"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 年级,届次,班主任 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="年级:" prop="gradeName">
            <el-select v-model="addForm.gradeName" placeholder="年级">
              <el-option label="一年级" value="1"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="届次:" prop="yearNumber">
            <el-input v-model="addForm.yearNumber"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="班主任:" prop="headTeacher">
            <el-input v-model="addForm.headTeacher"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 班长，教室，班级类型 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="班长:" prop="monitor">
            <el-input v-model="addForm.monitor"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="教室:" prop="classType">
            <el-select v-model="addForm.classroomId" placeholder="请选择教室">
              <el-option
                :label="item.dictValue"
                :value="item.dictValue"
                v-for="(item,index) in jsArr"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="班级类型:" prop="classType">
            <el-select v-model="addForm.classType" placeholder="请选择班级类型">
              <el-option
                :label="item.className"
                :value="item.classId"
                v-for="(item,index) in classArr"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 文理类型，备注，课程简介 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="文理类型:" prop="studyType">
            <el-select v-model="addForm.studyType" placeholder="文理类型">
              <el-option
                :label="item.dictValue"
                :value="item.dictValue"
                v-for="(item,index) in wlArr"
                :key="index"
              ></el-option>
            </el-select>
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
      <div class="btnBox" style="text-align:right;">
        <el-button type="primary" @click="submit()">提交</el-button>
        <el-button @click="cancel">返回</el-button>
      </div>
    </el-row>
  </div>
</template>

<script>
import { getDataById, addData, updateData } from "@/api/sam/class1";
import { assignment } from "@/utils/publicMethod";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  computed: {},
  mounted() {},
  data() {
    return {
      addForm: {
        extId: "", //学校名称
        classCode: "", //班级编码
        className: "", //班级名称
        yearNumber: "", //届次
        classroomId: "", //教室
        gradeName: "", //年级
        headTeacher: "", //班主任
        monitor: "", //班长
        classType: "", //班级类型
        studyType: "", //文理类型
        remarkMsg: "", //备注
        id: ""
      },
      wlArr: [], //文理类型
      extIdNameArr: [], //学校名称
      classArr: [], //班级类型
      jsArr: [], //教室类型
      rules: {
        classCode: [
          { required: true, message: "请填写正确的班级编码", trigger: "blur" }
        ],
        yearNumber: [
          { required: true, message: "请填写届次", trigger: "blur" }
        ],
        monitor: [
          { required: true, message: "请填写班长名称", trigger: "blur" }
        ],
        className: [
          { required: true, message: "请填写班级名称", trigger: "blur" }
        ],
        headTeacher: [
          { required: true, message: "请填写班主任名称", trigger: "blur" }
        ]
      }
    };
  },
  activated() {
    this.reset();
  },
  methods: {
    //根据id获取数据
    async init(id) {
      this.addForm.id = id || "";
      //id存在为编辑
      if (this.addForm.id) {
        let res = await getDataById({ id: this.addForm.id });
        let data = res.data;
        assignment(this.addForm, data);
      } else {
        //id不存在为新增
        assignment(this.addForm, {});
      }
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
    //获取文理类型,学校类型，班级类型，教室类型
    TypeName() {
      getDataListByTypeArray({
        type: [
          "WLLX",
          "METHOD_SAM_SCHOOLLIST",
          "METHOD_SAM_CLASSLIST",
          "METHOD_SAM_CLASSROOM"
        ]
      }).then(res => {
        if (res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.wlArr = data.WLLX;
          this.classArr = data.METHOD_SAM_CLASSLIST;
          this.jsArr = data.METHOD_SAM_CLASSROOM;
        }
      });
    },
    //添加
    async add() {
      let res = await addData(this.addForm);
      let data = res.data;
      console.log(res);
      if (res.rsCode == "AAAAAAA") {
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
      if (res.rsCode == "AAAAAAA") {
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
  },
  created() {
    this.TypeName();
  }
};
</script>

<style lang="scss">
.courseAdd .el-select {
  width: 100%;
}
.courseAdd .el-form-item--medium .el-form-item__content {
  margin-left: 120px !important;
}
.courseAdd .btnBox {
  margin: 0 auto 20px;
  float: right;
}
</style>
