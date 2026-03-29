<template>
    <div class="addUser_item">
        <titleBar :title="title"></titleBar>
        <div class="addUser_main">
            <el-form ref="ruleForm" :model="sizeForm" :rules="rules">
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="支行名称:" label-width="120px" prop="branchName">
                            <el-input :disabled="flag==2" v-model="sizeForm.branchName" placeholder="支行名称"></el-input>
                            <!-- <el-autocomplete
                              class="inline-input"
                              v-model="sizeForm.branchName"
                              :fetch-suggestions="querySearch"
                              placeholder="请输入内容"
                              :trigger-on-focus="false"
                              @select="handleSelect"
                              value-key="bankName"
                            ></el-autocomplete> -->
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="支行编码:" label-width="120px" prop="">
                            <el-input :disabled="flag==2" v-model="sizeForm.branchCode" placeholder="支行编码"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="支行地址:" label-width="120px" prop="branchAddress">
                            <el-input :disabled="flag==2" type="textarea" :rows="2" v-model="sizeForm.branchAddress" placeholder="支行地址"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="支行联系人:" label-width="120px" prop="branchContacts">
                            <el-input :disabled="flag==2" v-model="sizeForm.branchContacts" placeholder="支行联系人"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="联系人手机:" label-width="120px" prop="branchContactsPhone">
                            <el-input :disabled="flag==2" v-model="sizeForm.branchContactsPhone" placeholder="支行联系人手机"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item v-if="judgment" label="固定电话:" label-width="120px" prop="branchContactsTelephone">
                            <el-input :disabled="flag==2" v-model="sizeForm.branchContactsTelephone" placeholder="支行联系人固定电话"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <div v-if="judgment">
                      <el-col :span="8">
                        <el-form-item label="联盟机构号:" label-width="120px" prop="leagueCode">
                            <el-input :disabled="flag==1" v-model="sizeForm.leagueCode" placeholder="联盟机构号"></el-input>
                        </el-form-item>
                      </el-col>
                      <el-col :span="8">
                        <el-form-item label="选择省市区:" label-width="120px" prop="bankSubCode">
                            <el-cascader :disabled="flag==2" v-if="condition" @change="handleChange" v-model="cascaderValue" :options="options" :props="props"></el-cascader>
                          </el-form-item>
                      </el-col>
                      <el-col :span="8">
                          <el-form-item label="归属编码:" label-width="120px" prop="bankSubCode">
                              <el-input :disabled="true" v-model="sizeForm.bankSubCode" placeholder="归属编码"></el-input>
                          </el-form-item>
                      </el-col>
                    </div>
                    <div v-else>
                        <el-col :span="8">
                          <el-form-item label="关联分行名称:" label-width="120px" prop="bankSubName">
                            <el-select @change="selectFn" :disabled="flag==2" filterable v-model="sizeForm.bankSubName" placeholder="请选择">
                                <el-option
                                  v-for="item in BankNameList"
                                  :key="item.id"
                                  :label="item.branchName"
                                  :value="item.branchName">
                                </el-option>
                              </el-select>
                              <!-- <el-input v-model="sizeForm.bankSubCode" placeholder="关联支行编号"></el-input> -->
                          </el-form-item>
                      </el-col>
                      <el-col :span="8">
                        <el-form-item label="关联分行编号:" label-width="120px" prop="bankSubCode">
                              <el-input  :disabled="true" v-model="sizeForm.bankSubCode" placeholder="关联分行编号"></el-input>
                          </el-form-item>
                      </el-col>
                    </div>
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
import {insertBranchInfo,getSysRegionList,updateBranchInfo,getBankSubList} from '@/api/dataDictionary/bankBranch.js'
import {isMobile,isPhone} from '@/utils/validate.js'
export default {
  data() {
    return {
      title:"",
      options:[],
      BankNameList:[],
      cascaderValue:"",
      flag:0,
      judgment:false,
      ding:false,
      condition:true,
      dataCli:{},
      sizeForm: {
        branchName:"", //支行名称
        branchCode:"", //支行编码
        branchAddress:"",//支行地址
        branchContacts:"", //支行联系人
        branchContactsTelephone:"", //支行联系人固定电话
        branchContactsPhone:"", //支行联系人手机
        leagueCode:"",//联盟机构号
        bankSubCode:"",///分行编号
        bankSubName:"",//分行名称
        bankSubCode:"", //归属编码
        areaId:"",//区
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
        branchCode: [
            { required: true, message: '支行编码不能为空', trigger: 'blur' }
        ],
        branchAddress: [
            { required: true, message: '支行地址不能为空', trigger: 'blur' }
        ],
        branchContacts: [
            { required: true, message: '支行联系人不能为空', trigger: 'blur' }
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
            { required: true, message: '归属编码不能为空', trigger: 'blur' }
        ],
        leagueCode: [
            { required: true, message: '联盟机构号不能为空', trigger: 'blur' }
        ],
        bankSubName: [
            { required: true, message: '分行名称不能为空', trigger: 'change' }
        ],
        bankSubCode: [
            { required: true, message: '分行编码不能为空', trigger: 'blur' }
        ],
      },
    };
  },
  mounted(){
      getBankSubList().then(res=>{
      if(res.code==200){
        this.BankNameList=res.data
      }
    })
  },
  methods: {
    // 提交
    submit() {
      let parmas={
        ...this.sizeForm,
      }
      let submitFn = this.flag==1?updateBranchInfo:insertBranchInfo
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
    querySearch(queryString, cb) {
        var restaurants = this.BankNameList;
        var results = queryString ? restaurants.filter(this.createFilter(queryString)) : restaurants;
        // 调用 callback 返回建议列表的数据
        cb(results);
    },
    createFilter(queryString) {
        return (restaurant) => {
          return (restaurant.bankName.toLowerCase().indexOf(queryString.toLowerCase()) === 0);
        };
    },
    handleSelect(item) {
      this.sizeForm.branchCode=item.bankCode
    },
    handleChange(e){
      this.sizeForm.bankSubCode="01B1_"+ e[e.length-1]
    },
    selectFn(id){
     this.sizeForm.bankSubCode=this.BankNameList.filter(item=>item.branchName==id)[0].branchCode
    },
    // 添加判断
    ParticularsFlig(flag){
      this.judgment=flag
      this.title=flag?"添加齐鲁网点":"添加徽商网点"
      // this.flag=2
    },
    // 修改
    initmodification(data){
      if(data.bankSubCode.slice(0,4)=="01B1"){
        this.title="修改齐鲁网点"
        this.judgment=true
      }else{
        this.title="修改徽商网点"
        this.judgment=false
      }
      this.flag=1
      this.sizeForm={
        ...data
      }
      this.cascaderValue=[data.provinceId*1, data.cityId*1, data.areaId*1]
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
