<template>
  <div class="courseAdd">
    <!-- 头部标题 -->
    <titleBar :title="addForm.id ? '修改课程管理':'新增课程管理'"></titleBar>
    <el-form
      :model="addForm"
      :rules="rules"
      ref="addForm"
      label-width="120px"
      class="demo-ruleForm"
    >
      <!-- 学校名称,课程编码 ,课程分类-->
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
          <el-form-item label="课程编码:" prop="courseCode">
            <el-input v-model="addForm.courseCode"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="课程分类:" prop="typeName">
            <el-select v-model="addForm.type" placeholder="请选择课程分类">
              <el-option
                :label="item.dictValue"
                :value="item.dictCode"
                v-for="(item,index) in kcList"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 课程名称,学段,授课方式 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="课程名称:" prop="courseName">
            <el-input v-model="addForm.courseName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="学段:" prop="sectionId">
            <el-select v-model="addForm.sectionId" placeholder="请选择学段">
              <el-option
                :label="item.dictValue"
                :value="item.dictCode"
                v-for="(item,index) in xdArr"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="授课方式:" prop="teachWay">
            <el-select v-model="addForm.teachWay" placeholder="请选择授课方式">
              <el-option
                :label="item.dictValue"
                :value="item.dictCode"
                v-for="(item,index) in skArr"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 总学时，周学时，教材 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="总学时:" prop="totalHours">
            <el-input v-model="addForm.totalHours"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="周学时:" prop="weekHours">
            <el-input v-model="addForm.weekHours"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="教材:" prop="textbookId">
            <el-select v-model="addForm.textbookId" placeholder="请选择教材">
              <el-option
                :label="item.textbookName"
                :value="item.textbookId"
                v-for="(item,index) in textbookList"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 备注，状态，课程简介 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="备注:" prop="remarkMsg">
            <el-input v-model="addForm.remarkMsg"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="状态:" prop="state">
            <el-select v-model="addForm.state" placeholder="请选择学校类别">
              <el-option label="可用" value="0"></el-option>
              <el-option label="禁用" value="1"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 课程简介 -->
      <el-row>
        <el-col :span="24">
          <el-form-item label="课程简介:" prop="courseProfile">
            <el-input type="textarea" v-model="addForm.courseProfile"></el-input>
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
import { getDataById, addData, updateData } from "@/api/sam/course";
import { assignment } from "@/utils/publicMethod";
import { getDataListByTypeArray } from "@/api/common/dicLists";
export default {
  computed: {},
  mounted() {},
  data() {
    return {
      addForm: {
        extId: "", //所属学校
        courseCode: "", //课程编码
        type: "", //课程分类
        courseName: "", //课程名称
        sectionId: "", //学段
        teachWay: "", //授课方式
        totalHours: "", //总学时
        weekHours: "", //周学时
        textbookId: "", //教材
        remarkMsg: "", //备注信息
        state: "", //状态
        courseProfile: "", //课程简介
        id: ""
      },
      xdArr: [], //学段
      skArr: [], //授课方式
      extIdNameArr: [], //学校名称
      kcList: [], //课程分类
      textbookList: [], //学校教材
      rules: {
        courseCode: [
          { required: true, message: "请填写正确的课程编码", trigger: "blur" }
        ],
        courseName: [
          { required: true, message: "请填写正确的课程名称", trigger: "blur" }
        ]
      }
    };
  },
  activated() {
    this.reset();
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
    //获取学段,授课方式
    TypeName() {
      getDataListByTypeArray({
        type: [
          "RKXD",
          "SKFS",
          "METHOD_SAM_SCHOOLLIST",
          "METHOD_SAM_TEXTBOOKLIST",
          "ZXXKC"
        ]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.xdArr = data.RKXD;
          this.skArr = data.SKFS;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.textbookList = data.METHOD_SAM_TEXTBOOKLIST;
          this.kcList = data.ZXXKC;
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
    async change() {
      let res = await updateData(this.addForm);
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
    //返回
    cancel() {
      this.$emit("clickBack", true);
    }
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
