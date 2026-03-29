<template>
  <div class="eamCoursechapterAdd">
    <titleBar :title="!id ? '新增' : '修改'"></titleBar>
    <el-form :model="addOrUpdateForm" :rules="rules" ref="addOrUpdateForm" label-width="120px" class="demo-ruleForm">
      <el-row>
        <el-col :span="8">
            <el-form-item label="学校名称：" prop="schoolId">
              <el-select v-model="addOrUpdateForm.schoolId" clearable placeholder="请选择学校名称" :disabled="true">
                <el-option
                    :label="item.name"
                    :value="item.value"
                    v-for="(item,index) in extIdNameArr"
                    :key="index"
                    ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="参数名称" prop="configName" >
              <el-input v-model="addOrUpdateForm.configName" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="参数值" prop="configValue">
              <el-input v-model="addOrUpdateForm.configValue"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="参数描述" prop="configDesc">
              <el-input v-model="addOrUpdateForm.configDesc"></el-input>
            </el-form-item>
          </el-col>
          </el-row>
  </el-form>
  <div class="btnBox">
    <el-button type="primary" @click="submitForm()">提交</el-button>
      <el-button @click="back()">返回</el-button>
  </div>
  </div>
</template>

<script>
import { getDropDownList} from "@/api/eam/select";
export default {
  computed: {

  },
  mounted(){

  },
   data(){
    return {
        id:0,
        addOrUpdateForm: {
          schoolId: 1,
          configName: '',
          configValue: '',
          configDesc: ''
        },
        extIdNameArr:[],
        rules: {
          configValue: [
            { required: true, message: '参数值不能为空', trigger: 'blur' }
          ]
        }
    }
   },
   activated (){
    //  this.reset()
   },
    methods: {
      // 新增和修改
    addOrUpdate(id) { 
      this.id =  id || 0
       this.$nextTick(() => {
         this.$refs['addOrUpdateForm'].resetFields();
         this.extIdName()
        })
        if(this.d){
          // this.$API.sysuser.info(this.addForm.id).then(data=>{
          //   if (data && data.code === 0) {
          //     this.addForm = data.user
          //     console.log(data);
          //   }
          // })
          console.log("111",this.id)
        }
       
    },
       submitForm() {
        this.$refs['addOrUpdateForm'].validate((valid) => {
          if (valid) {
            this.update()
          } else {
            return false;
          }
        });
      },
      back(){
        this.$parent.addOrUpdateIsShow=true
      },
      update(){
      
       },
       //获取下拉框
     extIdName() {
      //获取学校名称
      getDropDownList({"code":"eam_schools"}).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data;
        }
      });
    },
    }
}
</script>
<style lang="scss" scoped>
.eamCoursechapterAdd .btnBox{
  margin: 0 auto 20px;
  float: right;
}

</style>