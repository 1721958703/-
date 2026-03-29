<template>
    <div class="addUser_item">
        <titleBar :title="flag?'添加工艺':'修改工艺'"></titleBar>
        <div class="addUser_main">
            <el-form ref="ruleForm" :model="sizeForm" :rules="rules">
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="工艺名称:" label-width="120px" prop="technologyName">
                            <el-input maxlength="10" show-word-limit v-model="sizeForm.technologyName" placeholder="工艺名称"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="工艺图片:" label-width="120px" prop="technologyUrl">
                            <el-input v-model="sizeForm.technologyUrl" placeholder="工艺图片"></el-input>
                        </el-form-item>
                    </el-col>
                    <!-- <el-col :span="8">
                        <el-form-item label="主题描述:" label-width="120px" prop="subjectDesc">
                            <el-input v-model="sizeForm.subjectDesc" placeholder="主题描述"></el-input>
                        </el-form-item>
                    </el-col> -->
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
import {addOrUpdateCardTechnology} from '@/api/dataDictionary/bankBranch.js'
import {ruleAlphanumerics} from '@/utils/validate.js'
export default {
  data() {
    return {
      flag:true,
      ding:false,
      sizeForm: {
        technologyName:"", //工艺名称
        technologyUrl:"",//工艺图片
        // subjectDesc:"",//主题描述
      },
      rules:{
        technologyName: [
            { required: true, message: '工艺名称不能为空', trigger: 'blur' },
            {validator:ruleAlphanumerics, trigger: 'blur'}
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
          addOrUpdateCardTechnology(parmas).then(resData => {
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