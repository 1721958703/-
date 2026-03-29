<template>
  <div class="orgext">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <el-form
      :model="orgextForm"
      :rules="rules"
      ref="orgextForm"
      label-width="120px"
      class="demo-ruleForm"
    >
      <el-row>
        <el-col :span="8">
          <el-form-item label="学校代码:" prop="extCode">
            <el-input v-model="orgextForm.extCode"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="学校名称:" prop="extName">
            <el-input v-model="orgextForm.extName"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="学校类别:" prop="type">
            <el-select v-model="orgextForm.type" placeholder="请选择学校类别">
              <el-option label="小学" value="小学"></el-option>
              <el-option label="中学" value="中学"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="地址:" prop="address">
            <el-input v-model="orgextForm.address"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="邮政编码:" prop="postcode">
            <el-input v-model="orgextForm.postcode"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="邮箱:" prop="mails">
            <el-input v-model="orgextForm.mails"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="联系电话:" prop="tel">
            <el-input v-model="orgextForm.tel"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="网址:" prop="website">
            <el-input v-model="orgextForm.website"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="负责人:" prop="contact">
            <el-input v-model="orgextForm.contact"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="行政区划:" prop="region">
            <el-select v-model="orgextForm.region" placeholder="请选择行政区划">
              <el-option
                v-for="item in orgextForm.regionOption"
                :label="item.lable"
                :value="item.value"
                :key="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label prop="region1">
            <el-select v-model="orgextForm.region1" placeholder="市辖区">
              <el-option
                v-for="item in orgextForm.regionOption"
                :label="item.lable"
                :value="item.value"
                :key="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label prop="region2">
            <el-select v-model="orgextForm.region2" placeholder="区/县">
              <el-option
                v-for="item in orgextForm.regionOption"
                :label="item.lable"
                :value="item.value"
                :key="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="建校年月:" prop="foundingTime">
            <el-input v-model="orgextForm.foundingTime" placeholder="示例:2019-02"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="组织机构代码:" prop="orgCode">
            <el-input v-model="orgextForm.orgCode"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="经度:" prop="positionX">
            <el-input v-model="orgextForm.positionX"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="纬度:" prop="positionY">
            <el-input v-model="orgextForm.positionY"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="备注:" prop="remarkMsg">
            <el-input v-model="orgextForm.remarkMsg"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="状态:" prop="state">
            <el-select v-model="orgextForm.state" placeholder="请选择学校类别">
              <el-option label="可用" value="0"></el-option>
              <el-option label="禁用" value="1"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="学校简介:" prop="extProfile">
            <el-input type="textarea" v-model="orgextForm.extProfile"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div class="btnBox">
      <el-button type="primary" @click="submitForm()">修改</el-button>
      <el-button @click="cancel()">返回</el-button>
    </div>
  </div>
</template>

<script>
import rules from "@/utils/verify";
import { assignment } from "@/utils/publicMethod";
import { getDataById, updateData } from "@/api/sam/orgext";
export default {
  name: "orgext",
  computed: {},
  mounted() {},
  data() {
    return {
      orgextForm: {
        extName: "北京海淀小学", //学校名称
        extCode: "100024304", //学校编码
        type: "小学", //学校类型
        address: "", //学校地址
        postcode: "", //邮政编码
        mails: "", //邮箱
        tel: "", //联系电话
        website: "", //网址
        contact: "", //负责人
        region: "", //行政区划
        region1: "",
        region2: "",
        regionOption: [
          { value: "北京", lable: "北京" },
          { value: "长春", lable: "长春" }
        ],
        foundingTime: "", //建校时间
        orgCode: "", //组织机构代码
        positionX: "", //经度位置
        positionY: "", //维度位置
        remarkMsg: "", //备注信息
        extProfile: "", //学校简介
        state: "" //状态
      },
      rules: {
        extName: [
          { required: true, message: "请填写正确的学校名称", trigger: "blur" }
        ],
        type: [
          { required: true, message: "请选择学校类别", trigger: "change" }
        ],
        address: [
          { required: true, message: "请填写正确的学校地址", trigger: "blur" }
        ],
        postcode: [
          { required: true, message: "请填写正确的邮政编码", trigger: "blur" }
        ],
        mails: [
          { required: true, message: "请填写正确的邮箱地址", trigger: "blur" }
        ],
        tel: [
          {
            required: true,
            validator: rules.FormValidate.Form().validatorPhone,
            trigger: "change"
          }
        ],
        website: [
          { required: true, message: "请填写正确的网址", trigger: "blur" }
        ],
        region: [
          { required: true, message: "请选择行政区划", trigger: "change" }
        ],
        contact: [
          { required: true, message: "请填写正确的负责人", trigger: "blur" }
        ],
        foundingTime: [
          { required: true, message: "请填写正确的建校年月", trigger: "change" }
        ]
      }
    };
  },
  activated() {
    this.reset();
    this.getData();
  },
  methods: {
    submitForm() {
      this.$refs["orgextForm"].validate(valid => {
        if (valid) {
          //修改
          this.update();
        } else {
          return false;
        }
      });
    },
    reset() {
      this.$refs["orgextForm"].resetFields();
    },
    //返回
    cancel() {
      console.log("返回");
    },
    //根据id获取数据
    async getData() {
      let id = 1;
      let res = await getDataById(id);
      let data = res.data;
      assignment(this.orgextForm, data);
    },
    //修改
    async update() {
      let res = await updateData(this.orgextForm);
      let data = res.data;
      console.log(res, data);
    }
  }
};
</script>

<style lang="scss">
.orgext .el-select {
  width: 100%;
}
.orgext .el-form-item--medium .el-form-item__content {
  margin-left: 120px !important;
}
.orgext .btnBox {
  margin: 0 auto 20px;
  float: right;
}
</style>
