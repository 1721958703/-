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
      <!-- 学校名称, 校区名称,负责人-->
      <el-row>
        <el-col :span="8">
          <el-form-item label="学校名称:" prop="extId">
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
          <el-form-item label="校区名称:" prop="campusName">
            <el-input v-model="addForm.campusName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="负责人:" prop="contact">
            <el-input v-model="addForm.contact"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 联系电话,地址,邮编 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="联系电话:" prop="tel">
            <el-input v-model="addForm.tel"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="地址:" prop="address">
            <el-input v-model="addForm.address"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="邮编:" prop="postcode">
            <el-input v-model="addForm.postcode"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 备注,状态 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="备注:" prop="remarkMsg">
            <el-input type="textarea" v-model="addForm.remarkMsg" rows="1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="状态:" prop="state">
            <el-select v-model="addForm.state" placeholder="请选择状态">
              <el-option label="可用" value="0"></el-option>
              <el-option label="禁用" value="1"></el-option>
            </el-select>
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
    return {
      dialogFormVisible: false,
      addForm: {
        id: "",
        extId: "", //所属学校
        campusName: "", //校区名称
        contact: "", //负责人
        tel: "", //联系电话
        postcode: "", //邮政编码
        address: "", //地址
        remarkMsg: "", //备注信息
        state: "" //状态
      },
      extIdNameArr: [], //学校名称
      rules: {
        campusName: [
          { required: true, message: "请填写正确的校区名称", trigger: "blur" }
        ],
        postcode: [
          { required: true, message: "邮编不能为空", trigger: "blur" }
        ],
        address: [
          { required: true, message: "请填写正确的地址", trigger: "blur" }
        ],
        tel: [
          { required: true, message: "请填写正确的联系电话", trigger: "blur" }
        ],
        contact: [{ required: true, message: "请填写负责人", trigger: "blur" }]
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
    //获取证件类型,
    TypeName() {
      getDataListByTypeArray({ type: ["METHOD_SAM_SCHOOLLIST"] }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
          this.extIdNameArr.unshift({ dictCode: "", dictValue: "全部" });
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
    },
    //根据id获取数据
    async init(id) {
      this.addForm.id = id || "";
      this.$refs["addForm"].resetFields();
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
    }
  }
};
</script>