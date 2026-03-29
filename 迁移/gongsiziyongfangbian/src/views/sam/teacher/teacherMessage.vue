<template>
  <div class="teacherMessage">
    <!-- 头部标题 -->
    <titleBar :title="dataForm.id?'修改教师信息':'新增教师信息'"></titleBar>
    <!-- 顶部form表单 -->
    <el-form :model="dataForm" class="demo-form-inline" :rules="rules" ref="dataForm">
      <!-- 学校名称，教师姓名，工号 -->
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
          <el-form-item label="姓名:" label-width="120px" prop="teacherName">
            <el-input v-model="dataForm.teacherName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="工号:" label-width="120px" prop="workerNumber">
            <el-input v-model="dataForm.workerNumber"></el-input>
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
      <!-- 出生日期，籍贯，部门 -->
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
          <el-form-item label="部门:" label-width="120px">
            <el-select v-model="dataForm.deptId" placeholder="部门">
              <el-option label="甲" value="1"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 职务，教师证编号，联系电话 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="职务:" label-width="120px">
            <el-select v-model="dataForm.work" placeholder="职务">
              <el-option label="职务甲" value="1"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="教师证编号:" label-width="120px" prop="teachNumber">
            <el-input v-model="dataForm.teachNumber"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="联系电话:" label-width="120px" prop="telephone">
            <el-input v-model="dataForm.telephone"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!--教龄，入校日期，离校日期 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="教龄:" label-width="120px" prop="teachYears">
            <el-input v-model="dataForm.teachYears"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="入校日期:" label-width="120px">
            <el-input v-model="dataForm.joinTime"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="离校日期:" label-width="120px">
            <el-input v-model="dataForm.quitTime"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!--现住址，备注，状态 -->
      <el-row>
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
import { getDataById, addData, updateData } from "@/api/sam/teacher";
import { getDataListByTypeArray } from "@/api/common/dicLists";
export default {
  props: ["id"],
  components: {},
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        cardType: "", //证件类型
        cardNumber: "", //证件号码
        teacherName: "", //教师姓名
        workerNumber: "", //工号
        state: "", //状态
        sex: "", //性别
        birthday: "", //出生日期
        nation: "", //民族
        nativePlace: "", //籍贯
        telephone: "", //联系电话
        address: "", //现住址
        remarkMsg: "", //备注
        deptId: "", //部门
        work: "", //职务
        joinTime: "", //入校日期
        quitTime: "", //离校日期
        teachYears: "", //教龄
        teachNumber: "" //教师证编号
      },
      extIdNameArr: [], //学校名称
      cardTypeArr: [], //证件类型
      sexArr: [], //性别
      rules: {
        //姓名
        teacherName: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorName,
            message: "姓名不能为空",
            trigger: "change"
          }
        ],
        //工号
        workerNumber: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorStudentNumber,
            message: "工号不能为空",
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
        //电话
        telephone: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorTel,
            message: "电话不能为空",
            trigger: "change"
          }
        ],
        //教师证编号
        teachNumber: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorIdNumber,
            message: "教师证编号不能为空",
            trigger: "change"
          }
        ],
        //教龄
        teachYears: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorTeachYears,
            message: "教龄不能为空",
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
    //获取证件类型,性别,学校名称
    TypeName() {
      getDataListByTypeArray({
        type: ["SFZJLX", "SEX", "METHOD_SAM_SCHOOLLIST"]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.cardTypeArr = data.SFZJLX;
          this.sexArr = data.SEX;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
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
      // this.$refs["addForm"].resetFields();
      //id存在为编辑
      if (this.dataForm.id) {
        let res = await getDataById({ id: this.dataForm.id });
        let data = res.data;
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          assignment(this.dataForm, data);
        }
      } else {
        //id不存在为新增
        assignment(this.dataForm, {});
      }
    }
  },
  created() {
    this.TypeName();
  },
  activated() {},
  mounted() {}
};
</script>
<style scoped lang="">
</style>