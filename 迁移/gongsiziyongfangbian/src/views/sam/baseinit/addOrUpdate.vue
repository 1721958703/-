<template>
  <div>
    <!-- 头部标题 -->
    <titleBar :title="!addForm.id ? '新增社区信息' : '修改社区信息'"></titleBar>
    <el-form
      :model="addForm"
      :rules="rules"
      ref="addForm"
      class="demo-form-inline"
      label-position="right"
      label-width="100px"
    >
      <!-- 学校名称, 参数名称,参数值-->
      <el-row>
        <el-col :span="8">
          <el-form-item label="学校名称:">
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
          <el-form-item label="参数名称:" prop="parameterName">
            <el-input v-model="addForm.parameterName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="参数值:" prop="parameterValue">
            <el-input v-model="addForm.parameterValue"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 参数描述 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="参数描述:">
            <el-input v-model="addForm.parameterDesc"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 提交,取消-->
      <el-row>
        <div style="text-align:right;">
          <el-button type="primary" @click="submit">提交</el-button>
          <el-button @click="cancel">取消</el-button>
        </div>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import { assignment } from "@/utils/publicMethod";
import { getDataById, addData, updateData } from "@/api/sam/campus";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  data() {
    // 参数值
    var vaparameterValue = (rule, value, callback) => {
      if (value === "") {
        callback(new Error("不能为空"));
      } else {
        // if (this.addForm.parameterValue !== "") {
        //   this.$refs.addForm.validateField("checkPass");
        // }

        this.addForm.parameterValue = value;
        callback();
      }
    };
    // 参数名称
    var vaparameterName = (rule, value, callback) => {
      if (value === "") {
        callback(new Error("不能为空"));
      } else {
        if (/^[A-Z]+$/.test(value)) {
          this.addForm.parameterName = value;
          callback();
        } else {
          callback(new Error("必须为大写"));
        }
      }
    };
    return {
      dialogFormVisible: false,
      addForm: {
        id: "",
        extId: "", //所属学校
        parameterName: "", //参数名称
        parameterValue: "", //参数值
        parameterDesc: "" //参数描述
      },
      extIdNameArr: [], //学校名称
      rules: {
        // 参数值
        parameterValue: [
          { required: true, validator: vaparameterValue, trigger: "blur" }
        ],
        // 参数名称
        parameterName: [
          { required: true, validator: vaparameterName, trigger: "blur" }
        ]
      }
    };
  },
  created() {
    this.TypeName();
  },
  methods: {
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
      // console.log(this.addForm);
      let res = await updateData(this.addForm);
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
    },
    //根据id获取数据
    async init(id) {
      this.addForm.id = id || "";
      this.$refs["addForm"].resetFields();
      console.log(id);
      //id存在为编辑
      if (this.addForm.id) {
        let res = await getDataById({ id: this.addForm.id });
        // console.log(res);
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          assignment(this.addForm, data);
        }
      } else {
        //id不存在为新增
        assignment(this.addForm, {});
      }
    },
    //获取学校名称,
    TypeName() {
      getDataListByTypeArray({ type: ["METHOD_SAM_SCHOOLLIST"] }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
        }
      });
    }
  }
};
</script>