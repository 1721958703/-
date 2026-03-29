<template>
  <div classid="studentMessage">
    <!-- 头部标题 -->
    <titleBar :title="dataForm.id?'修改学生信息':'新增学生信息'"></titleBar>
    <!-- 顶部form表单 -->
    <el-form :model="dataForm" classid="demo-form-inline" :rules="rules" ref="dataForm">
      <!-- 学校名称，姓名，学号 -->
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
          <el-form-item label="姓名:" label-width="120px" prop="studentName">
            <el-input v-model="dataForm.studentName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="学号:" label-width="120px" prop="studentNumber">
            <el-input v-model="dataForm.studentNumber"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 性别，证件类型，证件号码 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="性别:" label-width="120px">
            <el-select v-model="dataForm.sex" placeholder="性别">
              <el-option
                :label="item.dictValue"
                :value="item.dictCode"
                v-for="(item,index) in sexArr"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="证件类型:" label-width="120px">
            <el-select v-model="dataForm.cardType" placeholder="证件类型">
              <el-option
                :label="item.dictValue"
                :value="item.dictCode"
                v-for="(item,index) in cardTypeArr"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="证件号码:" label-width="120px" prop="cardNumber">
            <el-input v-model="dataForm.cardNumber"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 出生日期，籍贯，民族 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="出生日期:" label-width="120px" prop="birthday">
            <el-date-picker v-model="dataForm.birthday" type="date" placeholder="选择日期"></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="籍贯 :" label-width="120px" prop="nativePlace">
            <el-input v-model="dataForm.nativePlace"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="民族:" label-width="120px">
            <el-select v-model="dataForm.nation" placeholder="民族">
              <el-option
                :label="item.dictValue"
                :value="item.dictValue"
                v-for="(item,index) in mzArr"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 届次，班级，年级 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="届次:" label-width="120px" prop="yearNumber">
            <el-input v-model="dataForm.yearNumber" placeholder="届次"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="班级:" label-width="120px">
            <el-select v-model="dataForm.classId" placeholder="班级">
              <el-option
                :label="item.dictValue"
                :value="item.dictCode"
                v-for="(item,index) in classList"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="年级:" label-width="120px">
            <el-input v-model="dataForm.gradeName"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!--联系电话，现住址，备注 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="联系电话:" label-width="120px" prop="telephone">
            <el-input v-model="dataForm.telephone"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="现住址:" label-width="120px">
            <el-input v-model="dataForm.address"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="备注 :" label-width="120px">
            <el-input v-model="dataForm.remarkMsg"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 状态 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="状态:" label-width="120px">
            <el-select v-model="dataForm.state" placeholder="状态">
              <el-option label="可用" value="0"></el-option>
              <el-option label="禁用" value="1"></el-option>
            </el-select>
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
import { getDataById, addData, updateData } from "@/api/sam/student";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  props: [],
  components: {},
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        cardType: "", //证件类型
        cardNumber: "", //证件号码
        studentName: "", //姓名
        studentNumber: "", //学号
        yearNumber: "", //届次
        gradeName: "", //年级
        state: "", //状态
        sex: "", //性别
        birthday: "", //出生日期
        nativePlace: "", //籍贯
        nation: "", //民族
        classId: "", //班级
        telephone: "", //联系电话
        address: "", //现住址
        remarkMsg: "", //备注
        id: ""
      },
      cardTypeArr: [], //证件类型
      mzArr: [], //民族
      sexArr: [], //性别,
      classList: [], //班级列表
      extIdNameArr: [], //学校名称
      rules: {
        //姓名
        studentName: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorName,
            message: "姓名不能为空",
            trigger: "change"
          }
        ],
        //学号
        studentNumber: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorStudentNumber,
            message: "学号不能为空",
            trigger: "change"
          }
        ],
        //证件号码
        cardNumber: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorIdNumber,
            message: "证件号码不能为空",
            trigger: "change"
          }
        ],
        //出生日期
        birthday: [
          {
            required: true,
            message: "出生日期不能为空",
            trigger: "change"
          }
        ],
        //籍贯
        nativePlace: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorNativePlace,
            message: "籍贯不能为空",
            trigger: "change"
          }
        ],
        //届次
        yearNumber: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorYearNumber,
            message: "届次不能为空",
            trigger: "change"
          }
        ],
        //电话
        telephone: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorTel,
            message: "电话不能为空",
            trigger: "change"
          }
        ]
      }
    };
  },
  computed: {},
  methods: {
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
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          assignment(this.dataForm, data);
        }
      } else {
        //id不存在为新增
        assignment(this.dataForm, {});
      }
    },
    //获取证件类型,民族类型,性别，学校名称,班级列表
    TypeName() {
      getDataListByTypeArray({
        type: [
          "SFZJLX",
          "MZ",
          "SEX",
          "METHOD_SAM_SCHOOLLIST",
          "METHOD_SAM_CLASSLIST"
        ]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.cardTypeArr = data.SFZJLX;
          this.mzArr = data.MZ;
          this.sexArr = data.SEX;
          this.classList = data.METHOD_SAM_CLASSLIST;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
        }
      });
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