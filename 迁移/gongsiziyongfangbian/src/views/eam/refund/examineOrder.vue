<template>
  <div class="eamClassAdd">
    <titleBar title="退款审核"></titleBar>
    <el-form :model="examineOrderForm" ref="examineOrderForm" label-width="120px" class="demo-ruleForm">
      <el-row>
        <el-col :span="8">
            <el-form-item label="订单编号：" prop="orderCode">
              <el-input v-model="examineOrderForm.orderCode" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
           <el-col :span="8">
            <el-form-item label="支付渠道：" prop="payType">
              <el-select v-model="examineOrderForm.payType" clearable placeholder="请选择订单状态" :disabled="true">
                <el-option label="状态一" value="1"></el-option>
                <el-option label="状态二" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
         <el-col :span="8">
            <el-form-item label="退款金额：" prop="payAmt">
              <el-input v-model="examineOrderForm.payAmt" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
            <el-col :span="8">
              <el-form-item label="学员姓名：" prop="studentName">
                <el-input v-model="examineOrderForm.studentName" :disabled="true"></el-input>
              </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="联系电话：" prop="studentPhone">
              <el-input v-model="examineOrderForm.studentPhone" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
           <el-col :span="8">
              <el-form-item label="退款状态：" prop="refundState">
                <el-select v-model="examineOrderForm.refundState" clearable placeholder="请选择退款状态" :disabled="true">
                  <el-option label="状态一" value="1"></el-option>
                  <el-option label="状态二" value="2"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
              <el-form-item label="退款原因：" prop="reason">
                <el-input type="textarea" v-model="examineOrderForm.reason" :disabled="true"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="24">
            <el-form-item label="审核结果：" prop="workTopicAnswer">
                <el-radio v-model="examineOrderForm.workTopicAnswer" label="1">通过</el-radio>
                <el-radio v-model="examineOrderForm.workTopicAnswer" label="2">拒绝</el-radio>
            </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="审核意见：" prop="refundSuggest">
            <el-input type="textarea" v-model="examineOrderForm.refundSuggest"></el-input>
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
export default {
  computed: {

  },
  mounted(){

  },
   data(){
    return {
      examineOrderForm: {
        orderCode: '',
        payAmt: '100024304',
        studentName: '',
        studentPhone: '',
        payType: '',
        reason: '',
        refundState: '',
        refundSuggest: ''
      }
    }
   },
   activated (){
    //  this.reset()
   },
    methods: {
    examineOrder(id) { 
     console.log(id)
    },
    back(){
        this.$parent.examineOrderIsShow=true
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
