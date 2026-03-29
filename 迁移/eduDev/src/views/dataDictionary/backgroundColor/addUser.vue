<template>
    <div class="addUser_item">
        <titleBar :title="flag?'添加背景':'修改背景'"></titleBar>
        <div class="addUser_main">
            <el-form ref="ruleForm" :model="sizeForm" :rules="rules">
                <el-row>
                    <el-col :span="8">
                        <el-form-item class="colorPicker" label="颜色编码:" label-width="120px" prop="hexCode">
                            <el-input v-model="sizeForm.hexCode" placeholder="颜色编码"></el-input>
                            <el-color-picker v-model="sizeForm.hexCode" :predefine="predefineColors"></el-color-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="潘通色值:" label-width="120px" prop="pantoneCode">
                            <el-input v-model="sizeForm.pantoneCode" placeholder="潘通色值"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="中文名称:" label-width="120px" prop="nameCN">
                            <el-input maxlength="5" show-word-limit v-model="sizeForm.nameCN" placeholder="中文名称"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="是否可用:" label-width="120px" prop="isUsed">
                            <el-select v-model="sizeForm.isUsed" placeholder="请选择">
                              <el-option label="可用" value="1"></el-option>
                              <el-option label="不可用" value="2"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <!-- <el-form-item label="主题图片:" label-width="120px" prop="subjectUrl">
                            <el-input v-model="sizeForm.subjectUrl" placeholder="主题图片"></el-input>
                        </el-form-item> -->
                    </el-col>
                    <el-col :span="8">
                        <!-- <el-form-item label="主题描述:" label-width="120px" prop="subjectDesc">
                            <el-input v-model="sizeForm.subjectDesc" placeholder="主题描述"></el-input>
                        </el-form-item> -->
                    </el-col>
                </el-row>
            </el-form>
            <el-row>
                <el-col class="button" :span="24">
                    <el-button :loading="ding" @click="submit" type="primary">提交</el-button>
                    <el-button @click="upper" type="primary">返回</el-button>
                </el-col>
            </el-row>
        </div>
    </div>
</template>

<script>
import {addOrUpdateBackroudColor} from '@/api/dataDictionary/bankBranch.js'
import {ruleNumberAlphabet,ruleChineses,colorPicker} from '@/utils/validate.js'
export default {
  data() {
    return {
      flag:true,
      ding:false,
      sizeForm: {
        hexCode:"", //颜色编码
        pantoneCode:"", //潘通色值编码
        nameCN:"", //中文名称
        isUsed:"1", //是否可用

      },
      predefineColors: [
          '#ff4500',
          '#ff8c00',
          '#ffd700',
          '#90ee90',
          '#00ced1',
          '#1e90ff',
          '#c71585',
      ],
      rules:{
        hexCode: [
            { required: true, message: '颜色编码不能为空', trigger: 'blur' },
            {validator:colorPicker, trigger: 'blur'},
            {validator:colorPicker, trigger: 'change'}
        ],
        pantoneCode: [
            { required: true, message: '潘通色值编码不能为空', trigger: 'blur' },
            {validator:ruleNumberAlphabet, trigger: 'blur'}
        ],
        nameCN: [
            { required: true, message: '中文名称不能为空', trigger: 'blur' },
            {validator:ruleChineses, trigger: 'blur'}
        ],
        isUsed: [
            { required: true, message: '请选择', trigger: 'change' }
        ],
      },
    };
  },
  mounted(){
  },
  methods: {
    // 提交
    submit() {
         let parmas={
            ...this.sizeForm
          }
       this.$refs.ruleForm.validate(valid => {
        if (valid) {
          this.ding = true;
          addOrUpdateBackroudColor(parmas).then(resData => {
              this.ding = false;
              if (resData.code == "200") {
                this.$notify({
                  title: "操作成功",
                  message: "",
                  type: "success"
                });
                this.$parent.flag = true;
                this.$parent.inquire();
              }
            });
        }
      });
    },
    //修改
    initmodification(data){
      this.flag=false
      this.sizeForm={
          ...data
      }
    },
    // 返回
    upper() {
      this.$parent.flag = true;
    }
  }
};
</script>

<style lang="scss" scoped>
.addUser_item {
  width: 100%;
  height: 100%;
   .borderSize {
    border-bottom: 1px dashed #f2f2f2;
    margin-bottom: 10px;
  }
  .formItem {
    span {
      margin: 0 20px 0 0;
    }
    font-weight: bold;
  }
  .formdev {
    margin: 0;
  }
}
.addUser_main {
  width: 100%;
  height: 100px;
  padding: 5px 0 5px 0;
//   border: 1px solid #f2f2ff;
}
.button {
  text-align: right;
  margin-top: 10px;
}
</style>
<style lang="scss">
    .colorPicker .el-form-item__content{
      display: flex !important;
  }
</style>