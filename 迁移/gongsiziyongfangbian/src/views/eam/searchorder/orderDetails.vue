<template>
  <div class="eamClassAdd">
    <titleBar title="订单详情"></titleBar>
    <el-form :model="orderDetailsForm" ref="orderDetailsForm" label-width="120px" class="demo-ruleForm">
      <el-row>
        <el-col :span="8">
            <el-form-item label="订单编号：" prop="orderCode">
              <el-input v-model="orderDetailsForm.orderCode" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
           <el-col :span="8">
            <el-form-item label="订单状态：" prop="orderState">
              <el-select v-model="orderDetailsForm.orderState" clearable placeholder="请选择订单状态" :disabled="true">
                <el-option label="状态一" value="1"></el-option>
                <el-option label="状态二" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
              <el-form-item label="下单时间：" prop="orderCreateTime">
                  <el-date-picker v-model="orderDetailsForm.orderCreateTime" :disabled="true" type="datetime" placeholder="选择下单时间" format="yyyy-MM-dd HH:mm:ss"></el-date-picker>
              </el-form-item>
            </el-col>
        </el-row>
        <el-row>
           <el-col :span="8">
              <el-form-item label="支付时间：" prop="payTime">
                  <el-date-picker v-model="orderDetailsForm.payTime" :disabled="true" type="datetime" placeholder="选择支付时间" format="yyyy-MM-dd HH:mm:ss"></el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="学员姓名：" prop="studentName">
                <el-input v-model="orderDetailsForm.studentName" :disabled="true"></el-input>
              </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="联系电话：" prop="studentPhone">
              <el-input v-model="orderDetailsForm.studentPhone" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
          </el-row>
          <el-row>
          <el-col :span="8">
              <el-form-item label="支付渠道：" prop="payType">
                <el-select v-model="orderDetailsForm.payType" clearable placeholder="请选择支付渠道" :disabled="true">
                  <el-option label="类型一" value="1"></el-option>
                  <el-option label="类型二" value="2"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          <el-col :span="8">
            <el-form-item label="第三方订单号：" prop="paySerialCode">
              <el-input v-model="orderDetailsForm.paySerialCode" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
           <el-col :span="8">
            <el-form-item label="交易凭证：" prop="tradProof">
              <el-input v-model="orderDetailsForm.tradProof" :disabled="true"></el-input>
            </el-form-item>
          </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="商品金额：" prop="totalAmt">
            <el-input v-model="orderDetailsForm.totalAmt" :disabled="true"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
            <el-form-item label="实付金额：" prop="payAmt">
              <el-input v-model="orderDetailsForm.payAmt" :disabled="true"></el-input>
            </el-form-item>
        </el-col>
      </el-row>
  </el-form>
  <el-table
    :data="orderData"
    border
    stripe
    v-loading="loading"
    >
      <el-table-column
          prop="corseCode"
          header-align="center"
          align="center"
          label="课程编码">
      </el-table-column>
      <el-table-column
          prop="codeName"
          header-align="center"
          align="center"
          label="课程名称">
      </el-table-column>
      <el-table-column
          prop="totalhours"
          header-align="center"
          align="center"
          label="总学时">
      </el-table-column>
      <el-table-column
          prop="coursePrice"
          header-align="center"
          align="center"
          label="价格（元）">
      </el-table-column>
    </el-table>
     <!-- 分页 -->
      <el-pagination
        @size-change="sizeChangeHandle"
        @current-change="currentChangeHandle"
        :current-page.sync="pageIndex"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pageSize"
        :total="total"
        layout="total, sizes, prev, pager, next, jumper">
    </el-pagination>
  <div class="btnBox">
      <el-button type="primary" @click="back()">返回</el-button>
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
        orderDetailsForm: {
          orderCode: '',
          orderState: '',
          orderCreateTime: '',
          payTime: '',
          studentName: '',
          studentPhone: '',
          payType: '',
          paySerialCode: '',
          tradProof:'',
          totalAmt: '',
          payAmt: ''
        },
        orderData:[],
        loading:true,
        pageIndex: 1,
        pageSize: 10,
        total: 0
    }
   },
   activated (){
    //  this.reset()
   },
    methods: {
    orderDetails(id) { 
     console.log(id)
    },
     // 每页数
    sizeChangeHandle (val) {
        this.pageSize = val
        this.pageIndex = 1
    },
    // 当前页
    currentChangeHandle (val) {
        this.pageIndex = val
    },
    back(){
        this.$parent.orderDetailsIsShow=true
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
