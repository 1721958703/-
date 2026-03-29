<template>
  <div classid="score">
    <!-- 头部标题 -->
    <titleBar :title="dataForm.id?'修改学生信息':'新增学生信息'"></titleBar>
    <!-- 顶部form表单 -->
    <el-form :model="dataForm" classid="demo-form-inline" :rules="rules" ref="dataForm">
      <!-- 学校名称，学年学期，考试日期 -->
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
                :label="item.termName"
                :value="item.termId"
                v-for="(item,index) in termArr"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="考试日期:" label-width="120px" prop="examTime">
            <el-input v-model="dataForm.examTime"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 班级名称，课程名称，学号 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="班级名称:" label-width="120px">
            <el-select v-model="dataForm.classId" placeholder="班级名称">
              <el-option
                :label="item.className"
                :value="item.classId"
                v-for="(item,index) in classArr"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="课程名称:" label-width="120px">
            <el-select v-model="dataForm.courseId" placeholder="课程名称">
              <el-option label="三年级语文" value="1"></el-option>
              <el-option label="四年级英语" value="2"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="学号:" label-width="120px" prop="studentNumber">
            <el-input v-model="dataForm.studentNumber"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 学生姓名,成绩,任课老师 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="学生姓名:" label-width="120px" prop="studentName">
            <el-input v-model="dataForm.studentName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="成绩 :" label-width="120px" prop="score">
            <el-input v-model="dataForm.score"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="任课老师:" label-width="120px" prop="teacherName">
            <el-input v-model="dataForm.teacherName"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 备注 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="备注 :" label-width="120px">
            <el-input v-model="dataForm.remarkMsg"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 提交和返回 -->
      <el-row>
        <div style="text-align:right;">
          <el-button type="primary" plain @click="submitForm">提交</el-button>
          <el-button type="primary" plain @click="back">返回</el-button>
        </div>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import rules from "@/utils/verify";
import { assignment } from "@/utils/publicMethod";
// 根据id查询数据,保存数据信息,修改数据信息
import { getDataById, addData, updateData } from "@/api/sam/score";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  props: [],
  components: {},
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        courseId: "", //课程名称
        termId: "", //学年学期
        examTime: "", //考试日期
        classId: "", //班级名称
        studentName: "", //学生姓名
        score: "", //成绩
        studentNumber: "", //学号
        teacherName: "", //任课老师
        remarkMsg: "", //备注
        id: 666
      },
      extIdNameArr: [], //学校名称
      termArr: [], //学年学期
      classArr: [], //班级
      rules: {
        //考试日期
        examTime: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorStudentNumber,
            message: "不能为空",
            trigger: "change"
          }
        ],
        //学号
        studentNumber: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorIdNumber,
            message: "学号不能为空",
            trigger: "change"
          }
        ],
        //学生姓名
        studentName: [
          {
            required: true,
            message: "学生姓名不能为空",
            trigger: "change"
          }
        ],
        //成绩
        score: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorscore,
            message: "成绩不能为空",
            trigger: "change"
          }
        ],
        //任课老师
        teacherName: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorTel,
            message: "任课老师不能为空",
            trigger: "change"
          }
        ]
      }
    };
  },
  computed: {},
  methods: {
    //获取学校名称,学年学期，班级
    TypeName() {
      getDataListByTypeArray({
        type: [
          "METHOD_SAM_SCHOOLLIST",
          "METHOD_SAM_TERMLIST",
          "METHOD_SAM_CLASSLIST"
        ]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.termArr = data.METHOD_SAM_TERMLIST;
          this.classArr = data.METHOD_SAM_CLASSLIST;
        }
      });
    },
    //提交正则校验
    async submitForm(formName) {
      this.$refs["dataForm"].validate(valid => {
        if (valid) {
          if (this.dataForm.id) {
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
      let res = await addData(this.dataForm);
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
      let res = await updateData(this.dataForm);
      let data = res.data;
      // console.log(res);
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
    back() {
      this.$emit("clickBack", true);
    },
    //根据id获取数据
    async init(id) {
      this.dataForm.id = id || "";
      //id存在为编辑
      if (this.dataForm.id) {
        let res = await getDataById({ id: this.dataForm.id });
        let data = res.data;
        assignment(this.dataForm, data);
      } else {
        //id不存在为新增
        assignment(this.dataForm, {});
      }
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