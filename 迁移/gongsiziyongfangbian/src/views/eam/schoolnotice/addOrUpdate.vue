<template>
  <div class="eamCoursechapterAdd">
    <titleBar :title="!id ? '新增' : '修改'"></titleBar>
    <el-form :model="addOrUpdateForm" :rules="rules" ref="addOrUpdateForm" label-width="120px" class="demo-ruleForm">
      <el-row>
        <el-col :span="8">
            <el-form-item label="机构：" prop="schoolId">
              <el-select v-model="addOrUpdateForm.schoolId" clearable placeholder="请选择机构">
                 <el-option
                    :label="item.name"
                    :value="item.value"
                    v-for="(item,index) in extIdNameArr"
                    :key="index"
                    ></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="16">
            <el-form-item label="资讯标题：" prop="title">
              <el-input v-model="addOrUpdateForm.title"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="URL：" prop="noticeUrl">
              <el-input v-model="addOrUpdateForm.noticeUrl"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
        <el-col :span="24">
          <el-form-item label="资讯内容：" prop="notice">
            <tinymce :maxHeight="400" v-model="addOrUpdateForm.notice"></tinymce>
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
import tinymce from '@/components/Tinymce'
import { getDropDownList} from "@/api/eam/select";
export default {
  components: {
      tinymce
    },
  computed: {

  },
  mounted(){

  },
   data(){
    return {
        id:0,
        addOrUpdateForm: {
          schoolId: 1,
          title: '',
          noticeUrl: '',
          notice: ''
        },
        extIdNameArr:[],
        rules: {
          title: [
            { required: true, message: '资讯标题不能为空', trigger: 'blur' }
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
        if(this.id){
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
    }

  }
}
</script>
<style lang="scss" scoped>
.eamCoursechapterAdd .btnBox{
  margin: 0 auto 20px;
  float: right;
}

</style>