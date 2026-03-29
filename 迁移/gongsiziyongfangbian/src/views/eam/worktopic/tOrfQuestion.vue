<template>
    <!-- 判断题组件 -->
    <el-form :model="tOrfForm" :rules="rules" ref="addOrUpdateForm" label-width="120px" class="demo-ruleForm">
        <el-row>
            <el-col :span="24">
            <el-form-item label="题目答案：" prop="workTopicAnswer">
                <el-radio v-model="tOrfForm.workTopicAnswer" label="1">正确</el-radio>
                <el-radio v-model="tOrfForm.workTopicAnswer" label="2">错误</el-radio>
            </el-form-item>
        </el-col>
      </el-row>
        <el-row>
            <el-col :span="24">
                <el-form-item label="备注：" prop="remark">
                    <tinymce :maxHeight="400" v-model="tOrfForm.remark"></tinymce>
                </el-form-item>
            </el-col>
        </el-row>
    </el-form>
</template>

<script>
import tinymce from '@/components/Tinymce'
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
        tOrfForm: {
          remark:'',
          workTopicAnswer:'1'
        },
        rules: {
           workTopicAnswer: [
            { required: true, message: '请选择题目答案', trigger: 'change' }
          ]
        }
    }
   },
   activated(){
   },
 
   destoryed(){
   },
    methods: {
     
   
    }
    
}
</script>
<style lang="scss" scoped>

</style>