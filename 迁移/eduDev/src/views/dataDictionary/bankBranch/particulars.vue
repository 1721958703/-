<template>
    <div class="addUser_item">
        <titleBar :title='flag?"修改信息":"详情信息"'></titleBar>
        <div class="addUser_main">
            <el-form ref="ruleForm" :model="sizeForm" :rules="rules">
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="银行名称:" label-width="120px" prop="bankName">
                            <el-input :disabled="true" v-model="sizeForm.bankName" placeholder="银行名称"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="银行编号:" label-width="120px" prop="bankCode">
                            <el-input :disabled="true" v-model="sizeForm.bankCode" placeholder="code"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="负责人:" label-width="120px" prop="name">
                            <el-input :disabled="!flag" v-model="sizeForm.name" placeholder="负责人"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="卡主题:" label-width="120px" prop="subjectId">
                            <el-select :disabled="!flag" multiple  v-model="sizeForm.subjectId" placeholder="请选择" >
                                <el-option v-for="(item,index) in findCardSubjectListArr" :key="index" :label="item.subjectName" :value="item.id"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="卡工艺:" label-width="120px" prop="technologyId">
                            <el-select :disabled="!flag" multiple  v-model="sizeForm.technologyId" placeholder="请选择" >
                                <el-option v-for="(item,index) in findCardTechnologyListArr" :key="index" :label="item.technologyName" :value="item.id"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="卡背景色:" label-width="120px" prop="backgroudColorId">
                            <el-select :disabled="!flag" multiple  v-model="sizeForm.backgroudColorId" placeholder="请选择" >
                                <el-option v-for="(item,index) in findBackgroudColorListArr" :key="index" :label="item.nameCN" :value="item.id"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="卡版面:" label-width="120px" prop="typographyId">
                            <el-select multiple :disabled="!flag"  v-model="sizeForm.typographyId" placeholder="请选择" >
                                <el-option v-for="(item,index) in ffindCardTypographyListArr" :key="index" :label="item.typographyName" :value="item.id"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item label="地址:" label-width="120px" prop="address">
                            <el-input type="textarea" :rows="2" :disabled="!flag" v-model="sizeForm.address" placeholder="地址"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item label="电话:" label-width="120px" prop="phoneNumber">
                            <el-input type="textarea" :rows="2" :disabled="!flag" v-model="sizeForm.phoneNumber" placeholder="电话"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="退款时长:" label-width="120px" prop="refundInterval">
                            <el-input v-model="sizeForm.refundInterval" :disabled="!flag" placeholder="退款时长"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                    </el-col>
                    <el-col :span="8">
                    </el-col>
                </el-row>
            </el-form>
            <el-row>
                <el-col class="button" :span="24">
                    <el-button v-if="flag" :loading="ding" @click="submit" type="primary">提交</el-button>
                    <el-button @click="upper" type="primary">返回</el-button>
                </el-col>
            </el-row>
        </div>
    </div>
</template>

<script>
import {updateBankDictInfo,findCardSubjectList,findCardTechnologyList,findBackgroudColorList,findCardTypographyList} from '@/api/dataDictionary/bankBranch.js'
import {ruleAlphanumerics_num,rule_NumberAlphabet,rule_Chineses,rule_Number,ruleNum} from '@/utils/validate.js'
export default {
  data() {
    return {
      flag:0,
      ding:false,
      dataCli:{},
      sizeForm: {
        name:"",
        address:"",
        phoneNumber:"",
        subjectId:[],//
        technologyId: [],//
        backgroudColorId: [],//
        subjectIdCli:"",//
        technologyIdCli:"",//
        backgroudColorIdCli:"",//
        typographyIdCli:"",//
        typographyId:[],
      },
      findCardSubjectListArr:[],//卡主题
      findCardTechnologyListArr:[],//卡工艺
      findBackgroudColorListArr:[],//卡背景色 
      ffindCardTypographyListArr:[],//卡版面
      rules:{
        subjectId: [
            { type: 'array', required: true, message: '卡主题不能为空', trigger: 'change' }
        ],
        technologyId: [
            { type: 'array', required: true, message: '卡工艺不能为空', trigger: 'change' }
        ],
        backgroudColorId: [
            { type: 'array', required: true, message: '卡背景色不能为空', trigger: 'change' }
        ],
        bankName: [
            { required: true, message: '银行名称不能为空', trigger: 'blur' },
            {validator:ruleAlphanumerics_num, trigger: 'blur'}
        ]
        ,
        bankCode: [
            { required: true, message: '银行编号不能为空', trigger: 'blur' },
            {validator:rule_NumberAlphabet, trigger: 'blur'}
        ]
        ,
        name: [
            { required: true, message: '负责人不能为空', trigger: 'blur' },
            {validator:rule_Chineses, trigger: 'blur'}
        ],
        typographyId: [
            { type: 'array', required: true, message: '卡版面不能为空', trigger: 'change' }
        ]
        ,
        address: [
            { required: true, message: '地址不能为空', trigger: 'blur' }
        ]
        ,
        phoneNumber: [
            { required: true, message: '电话不能为空', trigger: 'blur' },
            {validator:rule_Number, trigger: 'blur'}
        ],
        refundInterval: [
            { required: true, message: '退款时长不能为空', trigger: 'blur' },
            {validator:ruleNum, trigger: 'blur'}
        ]
      },
    };
  },
  mounted(){
   findCardSubjectList().then(res=>{
       if(res.code==200){
           this.findCardSubjectListArr=res.data
       }
   })
      findCardTechnologyList().then(res=>{
       if(res.code==200){
           this.findCardTechnologyListArr=res.data
       }
   })
      findBackgroudColorList().then(res=>{
       if(res.code==200){
           this.findBackgroudColorListArr=res.data
       }
   })
   findCardTypographyList().then(res=>{
       if(res.code==200){
           this.ffindCardTypographyListArr=res.data
       }
   })
  },
  methods: {
    // 提交
    submit() {
        this.sizeForm.subjectIdCli=this.sizeForm.subjectId.join(",")
        this.sizeForm.technologyIdCli=this.sizeForm.technologyId.join(",")
        this.sizeForm.backgroudColorIdCli=this.sizeForm.backgroudColorId.join(",")
        this.sizeForm.typographyIdCli=this.sizeForm.typographyId.join(",")
         let parmas={
            ...this.sizeForm,
            subjectId:this.sizeForm.subjectIdCli,
            technologyId:this.sizeForm.technologyIdCli,
            backgroudColorId:this.sizeForm.backgroudColorIdCli,
            typographyId:this.sizeForm.typographyIdCli
          }
       this.$refs.ruleForm.validate(valid => {
        if (valid) {
           this.ding = true;
          updateBankDictInfo(parmas).then(resData => {
              this.ding = false;
              if (resData.code == "200") {
                this.$notify({
                  title: "操作成功",
                  message: "",
                  type: "success"
                });
                this.$parent.flag = true;
                this.$parent.ParticularsFlig = false;
                this.$parent.inquire();
              }
            });
          }
          
      });
    },
    ParticularsFlig(data){
        console.log(data)
        this.sizeForm={
            ...this.sizeForm,
            ...data
        }
        this.sizeForm.subjectId=data.subjectId.split(",").map(item=>item*1)
        this.sizeForm.technologyId=data.technologyId.split(",").map(item=>item*1)
        this.sizeForm.backgroudColorId=data.backgroudColorId.split(",").map(item=>item*1)
        this.sizeForm.typographyId=data.typographyId.split(",").map(item=>item*1)
       
    },
    // 修改
    initmodification(data) {
      this.sizeForm={
        ...this.sizeForm,
         ...data
       }
       this.dataCli={
         ...data
       }
       this.flag=1
        this.sizeForm.subjectId=data.subjectId?data.subjectId.split(",").map(item=>item*1):[]
        this.sizeForm.technologyId=data.technologyId?data.technologyId.split(",").map(item=>item*1):[]
        this.sizeForm.backgroudColorId=data.backgroudColorId?data.backgroudColorId.split(",").map(item=>item*1):[]
        this.sizeForm.typographyId=data.typographyId?data.typographyId.split(",").map(item=>item*1):[]
       
    },
    // 返回
    upper() {
      this.$parent.flag = true;
      this.$parent.ParticularsFlig = false;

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