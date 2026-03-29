<template>
  <div>
    <!-- 头部标题 -->
    <titleBar :title="addForm.id ? '修改课程管理':'新增课程管理'  "></titleBar>
    <el-form
      :model="addForm"
      :rules="rules"
      ref="addForm"
      class="demo-form-inline"
      label-position="right"
      label-width="100px"
    >
      <!-- 学校名称,教材编码,教材名称 -->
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
          <el-form-item label="教材编码:" prop="textbookCode">
            <el-input v-model="addForm.textbookCode"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="教材名称:" prop="textbook">
            <el-input v-model="addForm.textbook"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- ISBN,出版社,版次-->
      <el-row>
        <el-col :span="8">
          <el-form-item label="ISBN:">
            <el-input v-model="addForm.isbn"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="出版社:">
            <el-input v-model="addForm.press"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="版次:">
            <el-input v-model="addForm.versionNum"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 教材版本,备注,状态 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="教材版本:">
            <el-select v-model="addForm.versionName" placeholder="学校名称">
              <el-option
                :label="item.dictValue"
                :value="item.dictCode"
                v-for="(item,index) in jcArr"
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
        <el-col :span="8">
          <el-form-item label="状态:">
            <el-select v-model="addForm.state" placeholder="状态">
              <el-option label="可用" value="0"></el-option>
              <el-option label="禁用" value="1"></el-option>
            </el-select>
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
import { getDataById, addData, updateData } from "@/api/sam/textbook";
import { assignment } from "@/utils/publicMethod";
import { getDataListByTypeArray } from "@/api/common/dicLists";
export default {
  data() {
    return {
      dialogFormVisible: false,
      addForm: {
        extId: "", //学校名称
        state: "", //状态
        textbookCode: "", //教材编号
        textbook: "", //教材名称
        isbn: "", //isbn
        press: "", //出版社
        versionNum: "", //版次
        versionName: "", //教材版本
        id: "",
        remarkMsg: "" //备注信息
      },
      jcArr: [], //教材版本
      extIdNameArr: [], //学校名称
      rules: {
        // 教材编码
        textbookCode: [
          { required: true, message: "教材编码不能为空", trigger: "change" }
        ],
        // 教材名称
        textbook: [
          { required: true, message: "教材名称不能为空", trigger: "change" }
        ]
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
      // console.log(id);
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
    //获取教材版本,学校名称
    TypeName() {
      getDataListByTypeArray({
        type: ["TEXTBOOK", "METHOD_SAM_SCHOOLLIST"]
      }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.jcArr = data.TEXTBOOK;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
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
