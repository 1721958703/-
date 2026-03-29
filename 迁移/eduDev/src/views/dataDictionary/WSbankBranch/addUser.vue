<template>
    <div class="addUser_item">
        <titleBar :title="title"></titleBar>
        <div class="addUser_main">
            <el-form ref="ruleForm" :model="sizeForm" :rules="rules">
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="网点名称:" label-width="120px" prop="branchName">
                            <el-input :disabled="flag==2" v-model="sizeForm.branchName" placeholder="网点名称"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="网点编码:" label-width="120px" prop="">
                            <el-input :disabled="true" v-model="sizeForm.branchNumber" placeholder="网点编码"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="网点地址:" label-width="120px" prop="branchAddress">
                            <el-input :disabled="flag==2" type="textarea" :rows="2" v-model="sizeForm.branchAddress" placeholder="网点地址"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="关联支行名称:" label-width="120px" prop="bankSubName">
                          <el-select @change="selectFn" :disabled="flag==2" filterable v-model="sizeForm.bankSubName" placeholder="请选择">
                              <el-option
                                v-for="item in BankNameList"
                                :key="item.id"
                                :label="item.bankName"
                                :value="item.bankName">
                              </el-option>
                            </el-select>
                            <!-- <el-input v-model="sizeForm.bankSubCode" placeholder="关联支行编号"></el-input> -->
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item label="关联支行编号:" label-width="120px" prop="bankSubCode">
                            <el-input  :disabled="true" v-model="sizeForm.bankSubCode" placeholder="关联支行编号"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item >
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <el-row>
                <el-col class="button" :span="24">
                    <el-button v-if="flag!=2" :loading="ding" @click="submit" type="primary">提交</el-button>
                    <el-button @click="upper" type="primary">返回</el-button>
                </el-col>
            </el-row>
        </div>
    </div>
</template>

<script>
import {getBankNameList,saveBranchInfo,updateBranch} from '@/api/dataDictionary/bankBranch.js'
import {isMobile,isPhone} from '@/utils/validate.js'
export default {
  data() {
    return {
      title:"添加微商银行网点",
      BankNameList:[],
      cascaderValue:"",
      flag:0,
      ding:false,
      condition:true,
      dataCli:{},
      sizeForm: {
        branchName:"", //支行名称
        branchNumber:"", //支行编码
        branchAddress:"",//支行地址
        bankSubName:"", //支行联系人
        bankSubCode:"", //归属编码
      },
      props: {
          lazy: true,
          label:"name",
          value:"id",
          // emitPath:false,
          lazyLoad (node, resolve) {
               getSysRegionList({parentId:node.data?node.data.id||"":""}).then(res=>{
                if(res.code==200){
                  const nodes = res.data
                  .map(item => {
                    if(item.level_id==3)item.leaf=true
                    return item
                  });
                  resolve(nodes);
                }
              })
          }
        },
      rules:{
        branchName: [
            { required: true, message: '支行名称不能为空', trigger: 'blur' }
        ],
        branchNumber: [
            { required: true, message: '支行编码不能为空', trigger: 'blur' }
        ],
        branchAddress: [
            { required: true, message: '支行地址不能为空', trigger: 'blur' }
        ],
        bankSubName: [
            { required: true, message: '关联支行名称不能为空', trigger: 'blur' }
        ]
        ,
        branchContactsTelephone: [
            { required: true, message: '支行联系人固定电话', trigger: 'blur' },
            { validator: isPhone, trigger: 'blur' }
        ]
        ,
        branchContactsPhone: [
            { required: true, message: '支行联系人手机不能为空', trigger: 'blur' },
            { validator: isMobile, trigger: 'blur' }
        ],
        bankSubCode: [
            { required: true, message: '归属编码不能为空', trigger: 'change' }
        ]
      },
    };
  },
  mounted(){
      getBankNameList().then(res=>{
      if(res.code==200){
        this.BankNameList=res.data
      }
    })
  },
  updated(){
  },
  methods: {
    // 提交
    submit() {
      let parmas={
        ...this.sizeForm,
      }
      let submitFn = this.flag==1?updateBranch:saveBranchInfo
      this.$refs.ruleForm.validate(valid => {
        if (valid) {
          this.ding = true;
          submitFn(parmas).then(resData => {
              this.ding = false;
              if (resData.code == "200") {
                this.$notify({
                  title: "操作成功",
                  message: "",
                  type: "success"
                });
                this.$parent.flag = true;
                this.$parent.Itemflag = false;
                this.$parent.inquire();
              }
            });
        }
      });
    },
    handleChange(e){
      this.sizeForm.bankSubCode="01B1_"+ e[e.length-1]
    },
    // 详情
    ParticularsFlig(data){
      this.title="微商银行网点详情"
      this.flag=2
      this.sizeForm={
        ...data
      }
    },
    // 修改
    initmodification(data){
      this.title="修改微商银行网点"
      this.flag=1
      this.condition=false
      this.sizeForm={
        ...data
      }
      this.cascaderValue=[10000004, 10000050, 10000626]
      setTimeout(() => {
        this.condition = true;
      }, 100);
    },
    selectFn(id){
     this.sizeForm.bankSubCode=this.BankNameList.filter(item=>item.bankName==id)[0].bankCode
    },
    // 返回
    upper() {
      this.$parent.flag = true;
      this.$parent.Itemflag = false;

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