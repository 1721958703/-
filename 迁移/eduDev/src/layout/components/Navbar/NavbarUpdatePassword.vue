<template>
  <el-dialog
    title="修改密码"
    :visible.sync="visible"
    :append-to-body="true">
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmit()" label-width="80px">
      <!-- <el-form-item label="账号">
        <span>{{ userName }}</span>
      </el-form-item> -->
      <el-form-item label="原密码" prop="password">
        <el-input type="password" v-model="dataForm.password" show-password></el-input>
      </el-form-item>
      <el-form-item label="新密码" prop="newPassword">
        <el-input type="password" v-model="dataForm.newPassword" show-password></el-input>
      </el-form-item>
      <el-form-item label="确认密码" prop="confirmPassword">
        <el-input type="password" v-model="dataForm.confirmPassword" show-password></el-input>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="visible = false">取消</el-button>
      <el-button :loading="loading" type="primary" @click="dataFormSubmit()">确定</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { clearLoginInfo } from '@/utils'
  import { specialSituation} from '@/utils/validate.js'
  import {updatePassword} from '@/api/systemManagement/userManagement.js'
  export default {
    data () {
      var validateConfirmPassword = (rule, value, callback) => {
        if (this.dataForm.newPassword !== value) {
          callback(new Error('确认密码与新密码不一致'))
        } else {
          callback()
        }
      }
      return {
        loading:false,
        userid:"",
        visible: false,
        userName:123,
        dataForm: {
          userId:"",
          password: '',
          newPassword: '',
          confirmPassword: ''
        },
        dataRule: {
          password: [
            { required: true, message: '原密码不能为空', trigger: 'blur' }
          ],
          newPassword: [
            { required: true, message: '新密码不能为空', trigger: 'blur' },
            {validator:specialSituation, trigger: 'blur'}
          ],
          confirmPassword: [
            { required: true, message: '确认密码不能为空', trigger: 'blur' },
            { validator: validateConfirmPassword, trigger: 'blur' }
          ]
        }
      }
    },
    created() {
     this.dataForm.userId = JSON.parse(sessionStorage.getItem("userInfo")).userId
    },
    computed: {},
    methods: {
      // 初始化
      init () {
        this.visible = true
        this.$nextTick(() => {
          this.$refs['dataForm'].resetFields()
        })
      },
      // 表单提交
      dataFormSubmit () {
        this.$refs['dataForm'].validate((valid) => {
          if (valid) {
            this.loading=true
            updatePassword({...this.dataForm}).then(res=>{
              this.loading=false
              if(res&&res.code==200){
                  this.$message({
                  message: '操作成功',
                  type: 'success',
                  duration: 1500,
                  onClose: () => {
                    this.visible = false
                    this.$nextTick(() => {
                      clearLoginInfo()
                      this.$router.replace({ name: 'login' })
                    })
                  }
                })
              }
            })
            // this.$API.user.updatePwd().then(data=>{
            //   if (data && data.code === 0) {
            //     this.$message({
            //       message: '操作成功',
            //       type: 'success',
            //       duration: 1500,
            //       onClose: () => {
            //         this.visible = false
            //         this.$nextTick(() => {
            //           this.mainTabs = []
            //           clearLoginInfo()
            //           this.$router.replace({ name: 'login' })
            //         })
            //       }
            //     })
            //   } else {
            //     this.$message.error(data.msg)
            //   }
            // })

          }
        })
      }
    }
  }
</script>

