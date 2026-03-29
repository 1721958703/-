<template>
    <div class="addUser_item">
        <titleBar :title="flag==0?'添加用户':'修改用户'"></titleBar>
        <div class="addUser_main">
            <el-form ref="ruleForm" :model="sizeForm" :rules="rules">
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="用户名称:" label-width="120px" prop="userName">
                            <el-input v-model="sizeForm.userName" maxlength="10" show-word-limit></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="登录名称:" label-width="120px" prop="loginName">
                            <el-input v-model="sizeForm.loginName" maxlength="10" show-word-limit></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="用户角色:" label-width="120px" prop="roleId">
                            <el-select :disabled="!jurisdiction" v-model="sizeForm.roleId" placeholder="请选择" >
                                <el-option v-for="(item,index) in rolelist" :key="index" :label="item.roleName" :value="item.roleId"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8" v-if="!flag">
                        <el-form-item label="登录密码:" label-width="120px" prop="password">
                            <el-input   v-model="sizeForm.password"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="用户状态:" label-width="120px">
                            <el-select :disabled="!jurisdiction" v-model="sizeForm.userState" placeholder="请选择">
                                <el-option label="可用" :value="1"></el-option>
                                <el-option label="禁用" :value="2"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <!-- <el-col :span="8">
                       <el-form-item label="管辖权限:" label-width="120px" prop="menuIds">
                            <el-tree :data="OrgTreeList" :props="menuListTreeProps" show-checkbox node-key="menuId" ref="menuListTree2" :highlight-current="true" :expand-on-click-node="true" :default-checked-keys="arrData" :default-expanded-keys="defaultArr">
                            </el-tree>
                        </el-form-item>
                    </el-col> -->
                    <!-- <el-col :span="16">
                        <el-row>
                             <el-col :span="12">
                                <el-form-item label="登录密码:" label-width="120px" prop="password">
                                    <el-input v-model="sizeForm.password"></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="用户状态:" label-width="120px">
                                    <el-select v-model="sizeForm.userState" placeholder="请选择">
                                        <el-option label="可用" :value="1"></el-option>
                                        <el-option label="禁用" :value="2"></el-option>
                                    </el-select>
                                </el-form-item>
                            </el-col>
                        </el-row>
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
import {addition,userEdit} from '@/api/systemManagement/userManagement.js'
import {roleGetlist} from '@/api/common/index.js'
import {ruleAlphanumeric,specialSituation} from '@/utils/validate.js'
export default {
  data() {
    return {
     jurisdiction:false,
     ding:false,
      flag: 0,
      sizeForm: {
        userState:1,//状态
        userName: "",//用户名称
        loginName: "",//登录名称
        roleId:"",//用户角色
        password:"",//登录密码
        // menuIds:"",//权限
      },
      menuListTreeProps: { label: "functionName", children: "children" },
      rolelist:[],
      OrgTreeList:[],//terr数据
      arrData:[],//terr数据默认选中
      defaultArr:[1],//terr数据默认展开
      rules: {
        roleId: [
          { required: true, message: "请选择角色", trigger: "change" }
        ],
        userName: [
          { required: true, message: "请填写用户名称", trigger: "blur" }
        ],
        loginName: [
          { required: true, message: "请填写登录名称", trigger: "blur" },
          { validator: ruleAlphanumeric, trigger: 'blur' }
        ],
        password: [
          { required: true, message: "请填写用户密码", trigger: "blur" },
          {validator:specialSituation, trigger: 'blur'}
        ],
        menuIds: [
          { required: true, message: "请选择用户权限", trigger: "blur" }
        ]
      }
    };
  },
  created(){
    if(JSON.parse(sessionStorage.getItem("userInfo")||"{}").level==0){
      this.jurisdiction=true
    }
  },
  mounted(){
    roleGetlist().then(res=>{
        if(res.code==200){
            this.rolelist=res.data
        }
    })
  },
  methods: {
    // 提交
    submit() {
      // 获取权限id
      // this.sizeForm.menuIds = this.$refs.menuListTree2
      //   .getCheckedKeys()
      //   // .concat(this.$refs.menuListTree2.getHalfCheckedKeys())
      //   .join(",");
        // 验证
       this.$refs.ruleForm.validate(valid => {
        if (valid) {
          this.ding = true;
          let parmas={
            ...this.sizeForm
          }
          if (this.flag) {
              userEdit(parmas).then(resData => {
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
          } else {
             addition(parmas).then(resData => {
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
        } else {
          return false;
        }
      });
    },
    // 修改
    initmodification(data) {
       this.flag=1
       this.sizeForm={
         ...this.sizeForm,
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