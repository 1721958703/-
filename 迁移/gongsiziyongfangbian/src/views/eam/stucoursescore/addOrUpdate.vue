<template>
  <div class="eamClassAdd">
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
              <el-form-item label="课程分类：" prop="courseId">
                <el-select v-model="addOrUpdateForm.courseId" clearable placeholder="请选择课程分类">
               <el-option
                    :label="item.name"
                    :value="item.value"
                    v-for="(item,index) in courseTypeArr"
                    :key="index"
                    ></el-option>
                </el-select>
              </el-form-item>
            </el-col>
             <el-col :span="8">
               <el-form-item label="课程名称：" prop="courseName">
                <el-select v-model="addOrUpdateForm.courseName" clearable placeholder="请选择课程分类">
                  <el-option label="第一章" value="0"></el-option>
                  <el-option label="第二章" value="1"></el-option>
                </el-select>
              </el-form-item>
           
        </el-col>
        </el-row>
        <el-row>
           <el-col :span="8">
                <el-form-item label="任课老师：" prop="teacherName">
                    <el-input v-model="addOrUpdateForm.teacherName" :disabled="true"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="学员号：" prop="studentCode" :disabled="true">
                    <el-input v-model="addOrUpdateForm.studentCode"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="联系电话：" prop="studentPhone">
                    <el-input v-model="addOrUpdateForm.studentPhone"></el-input>
                </el-form-item>
            </el-col>
          </el-row>
          <el-row>
          <el-col :span="8">
              <el-form-item label="学员姓名：" prop="studentName" :disabled="true">
                  <el-input v-model="addOrUpdateForm.studentName"></el-input>
              </el-form-item>
            </el-col>
             <el-col :span="8">
                <el-form-item label="成绩：" prop="score">
                    <el-input v-model="addOrUpdateForm.score"></el-input>
                </el-form-item>
            </el-col>
         <el-col :span="8">
              <el-form-item label="考试日期：" prop="examTime">
                  <el-date-picker v-model="addOrUpdateForm.examTime" type="date" placeholder="选择日期" format="yyyy-MM-dd"
      value-format="yyyy-MM-dd"> </el-date-picker>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="备注：" prop="remark">
                <el-input type="textarea" rows="1" maxlength="200" v-model="addOrUpdateForm.remark"></el-input>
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
          courseName: '',
          courseId: '',
          teacherName: '',
          studentPhone: '',
          studentCode: '',
          studentName: '',
          score: '',
          examTime:'',
          remark: ''
        },
        extIdNameArr:[],
        courseTypeArr:[],
        rules: {
          studentPhone: [
            { required: true, message: '联系电话不能为空', trigger: 'blur' }
          ],
          score: [
            { required: true, message: '成绩不能为空', trigger: 'blur' }
          ],
          examTime: [
            { required: true, message: '考试时间不能为空', trigger: 'change' }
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
        //课程分类
        getDropDownList({"code":"eam_course_type","id1":this.addOrUpdateForm.schoolId}).then(res => {
          if (res && res.rsCode == "AAAAAAA") {
            let data = res.data;
            this.courseTypeArr = data;
          }
        });
      
    }

  }
}
</script>
<style lang="scss" scoped>
.eamClassAdd .btnBox{
  margin: 0 auto 20px;
  float: right;
}

</style>
<style>
.eamClassAdd .avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
 .eamClassAdd .avatar-uploader .el-upload:hover {
    border-color: #409EFF;
  }
 .eamClassAdd .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 160px;
    height: 120px;
    line-height: 120px;
    text-align: center;
  }
 .eamClassAdd .avatar {
    width: 160px;
    height: 120px;
    display: block;
  }
</style>