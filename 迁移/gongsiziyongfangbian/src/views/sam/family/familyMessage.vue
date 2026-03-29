<template>
  <div class="studentMessage">
    <!-- 头部标题 -->
    <titleBar :title="dataForm.id?'修改家庭信息':'新增家庭信息'"></titleBar>
    <!-- 顶部form表单 -->
    <el-form :model="dataForm" class="demo-form-inline" :rules="rules" ref="dataForm">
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
          <el-form-item label="姓名:" label-width="120px" prop="name">
            <el-input v-model="dataForm.name"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="学号:" label-width="120px" prop="studentNumber">
            <el-input v-model="dataForm.studentNumber"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 家庭成员姓名，关系，证件类型 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="家庭成员姓名:" label-width="120px" prop="familyUsername">
            <el-input v-model="dataForm.familyUsername" placeholder="家庭成员姓名"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="关系:" label-width="120px">
            <el-select v-model="dataForm.relation" placeholder="关系">
              <el-option
                :label="item.dictValue"
                :value="item.dictCode"
                v-for="(item,index) in gxArr"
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
      </el-row>
      <!-- 证件号码， 出生日期，籍贯-->
      <el-row>
        <el-col :span="8">
          <el-form-item label="证件号码:" label-width="120px" prop="cardNumber">
            <el-input v-model="dataForm.cardNumber"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="出生日期:" label-width="120px" prop="birthday">
            <el-date-picker v-model="dataForm.birthday" type="date" placeholder="选择日期"></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="籍贯 :" label-width="120px" prop="nativePlace">
            <el-input v-model="dataForm.nativePlace" placeholder="籍贯"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 民族，联系电话，是否监护人 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="民族:" label-width="120px">
            <el-select v-model="dataForm.nation" placeholder="民族">
              <el-option
                :label="item.dictValue"
                :value="item.dictCode"
                v-for="(item,index) in mzArr"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="联系电话:" label-width="120px" prop="tel">
            <el-input v-model="dataForm.telephone"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="是否监护人:" label-width="120px">
            <el-select v-model="dataForm.guardian" placeholder="是否监护人">
              <el-option label="是" value="0"></el-option>
              <el-option label="否" value="1"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <!--现住址，工作单位，职务 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="现住址:" label-width="120px">
            <el-input v-model="dataForm.address"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="工作单位 :" label-width="120px">
            <el-input v-model="dataForm.workplace"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="职务 :" label-width="120px">
            <el-input v-model="dataForm.work"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 备注 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="备注:" label-width="120px">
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
// import rules from "@/utils/verify";
import { assignment } from "@/utils/publicMethod";
import { getDataById, addData, updateData } from "@/api/sam/family";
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
        name: "", //姓名
        studentNumber: "", //学号
        familyUsername: "", //家庭成员姓名
        workplace: "", //工作单位
        status: "", //状态
        relation: "", //关系
        birthday: "", //出生日期
        nativePlace: "", //籍贯
        nation: "", //民族
        guardian: "", //是否监护人
        telephone: "", //联系电话
        address: "", //现住址
        work: "", //职务
        remarkMsg: "" //备注
      },
      cardTypeArr: [], //证件类型
      mzArr: [], //民族
      gxArr: [], //家庭关系
      extIdNameArr: [], //学校名称
      rules: {
        //姓名
        name: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorName,
            message: "请输入姓名",
            trigger: "blur"
          },
          { min: 2, max: 7, message: "长度在 2 到 7 个字符", trigger: "blur" }
        ],
        //学号
        studentNumber: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorStudentNumber,
            message: "请输入学号",
            trigger: "blur"
          }
        ],
        //证件号码
        cardNumber: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorIdNumber,
            message: "请输入证件号码",
            trigger: "blur"
          }
        ],
        //出生日期
        birthday: [
          {
            required: true,
            message: "请输入生日",
            trigger: "blur"
          }
        ],
        //籍贯
        nativePlace: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorNativePlace,
            message: "请输入籍贯",
            trigger: "blur"
          }
        ],
        //家庭成员姓名
        familyUsername: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorName,
            message: "请输入姓名",
            trigger: "blur"
          }
        ],
        //电话
        telephone: [
          {
            required: true,
            // validator: rules.FormValidate.Form().validatorTel,
            message: "请输入电话",
            trigger: "blur"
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
    //获取证件类型,民族类型,家庭关系,学校名称
    TypeName() {
      getDataListByTypeArray({
        type: ["SFZJLX", "MZ", "JTGX", "METHOD_SAM_SCHOOLLIST"]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.cardTypeArr = data.SFZJLX;
          this.mzArr = data.MZ;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.gxArr = data.JTGX;
        }
      });
    },
    //添加
    async add() {
      let res = await addData(this.dataForm);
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
      let res = await updateData(this.dataForm);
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