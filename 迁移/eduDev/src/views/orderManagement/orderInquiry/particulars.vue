<template>
    <div class="particulars_item">
        <titleBar title="订单详情"></titleBar>
        <div class="particulars_main">
            <el-form :model="sizeForm" :rules="rules">
                <el-row class="borderSize">
                    <el-col >
                        <el-form-item class="formItem formdev">
                            <span>客户信息</span>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="客户姓名:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.clientName"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="客户电话:" label-width="120px" >
                            <el-input :disabled="true" v-model="sizeForm.clientPhone"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item  >
                        </el-form-item>
                    </el-col>
                </el-row>
                  <el-row class="borderSize">
                    <el-col >
                        <el-form-item class="formItem formdev">
                            <span>订单信息</span>
                        </el-form-item>
                    </el-col>
                </el-row>
                  <el-row>
                    <el-col :span="8">
                        <el-form-item label="订单编号:" label-width="120px" >
                            <el-input :disabled="true" v-model="sizeForm.orderNo" ></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="银行唯一序列号:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.bankSerialNumber"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                          <el-form-item label="卡类型:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.cardTypeName"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                       <el-form-item label="支付金额:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.txnAmt" >
                                <div slot="suffix">元</div>
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="最迟支付时间:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.lastPayTime"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                         <el-form-item label="支付时间:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.payDate"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                       <el-form-item label="下单时间:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.orderDateTime"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item label="订单状态:" label-width="120px">
                            <el-select :disabled="true" v-model="sizeForm.orderStatus" placeholder="请选择">
                                <el-option v-for="(item) in OrderStateList" :key="item.code" :label="item.name" :value="item.code"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="审核失败原因:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.auditFailCause"></el-input>
                        </el-form-item>
                    </el-col>
                    
                </el-row>
                 <el-row>
                     <el-col :span="8">
                        <el-form-item label="卡工艺:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.cardTechnologyName"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="ai 审核时间:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.aiAuditDate"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                         <el-form-item label="人工审核时间:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.artificialAuditDate"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                 <el-row>
                     <el-col :span="8">
                        <el-form-item label="工厂审核时间:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.factoryAuditDate"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item label="颜色编码:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.hexCode"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="卡主题ID:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.cardSubjectName"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                 <el-row>
                      <el-col :span="8">
                         <el-form-item label="卡片排版ID:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.cardTypographyName"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="是否退款:" label-width="120px">
                            <el-select :disabled="true" v-model="sizeForm.isRefund">
                                <el-option label="否" value="0">
                                </el-option>
                                <el-option label="是" value="1">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="退款时间:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.refundDate"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                 <el-row>
                     <el-col :span="8">
                        <el-form-item label="银行编号:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.bankCode"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item label="核查状态:" label-width="120px">
                            <el-select :disabled="true" v-model="sizeForm.checkState">
                                 <el-option label="未核查" value="0">
                                </el-option>
                                <el-option label="已核查" value="1">
                                </el-option>
                                <el-option label="核查不通过" value="2">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item label="制卡日期:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.manufactureDate"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                       <el-form-item label="订单上送状态:" label-width="120px">
                            <el-select :disabled="true" v-model="sizeForm.sendStatus">
                                 <el-option label="未上送" :value="0">
                                </el-option>
                                <el-option label="已上送" :value="1">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item label="是否开发票:" label-width="120px">
                            <el-select :disabled="true" v-model="sizeForm.isInvoice">
                                 <el-option label="未开" :value="0">
                                </el-option>
                                <el-option label="已开" :value="1">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                         <el-form-item label="是否已修改:" label-width="120px">
                            <el-select :disabled="true" v-model="sizeForm.ifModify">
                                 <el-option label="否" :value="0">
                                </el-option>
                                <el-option label="是" :value="1">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col> 
                </el-row>
                <el-row class="borderSize">
                    <el-col >
                        <el-form-item class="formItem formdev">
                            <span>银行信息</span>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                         <el-form-item label="所属银行:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.bankName"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item label="所属分行:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.bankSubName"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item label="所属支行:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.branchName"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                         <el-form-item label="省:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.provinceName"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item label="市:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.cityName"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item label="区:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.areaName"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row class="borderSize">
                    <el-col >
                        <el-form-item class="formItem formdev">
                            <span>快递信息</span>
                        </el-form-item>
                    </el-col>
                </el-row>
                 <el-row>
                    <el-col :span="8">
                        <el-form-item label="快递公司:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.courierCompany"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="快递单号:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.trackNumber"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="邮寄地址:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.address"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="邮寄时间:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.courierDate"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="缩略图地址:" label-width="120px">
                            <img :src="sizeForm.thumbnailFileUrl" alt="">
                        </el-form-item>
                        <!-- <el-form-item label="正面图片地址:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.facadeImageUrl"></el-input>
                        </el-form-item> -->
                    </el-col>
                    <el-col :span="8">
                        <!-- <el-form-item label="缩略图地址:" label-width="120px">
                            <img :src="sizeForm.thumbnailFileUrl" alt="">
                        </el-form-item> -->
                    </el-col>
                </el-row>
            </el-form>
            <el-row>
                <el-col class="button" :span="24">
                    <!-- <el-button type="primary">提交</el-button> -->
                    <el-button @click="upper" type="primary">返回</el-button>
                </el-col>
            </el-row>
        </div>
    </div>
</template>

<script>
import {getOrderDetail} from '@/api/orderManagement/orderInquiry.js'
import {getOrderStateList,findCardSubjectList,findCardTechnologyList,findBackgroudColorList} from '@/api/common'

export default {
  data() {
    return {
      flag: 0,
      sizeForm: {
        orderStatus:"",//订单状态
        txnAmt: "",//金额
      },
      OrderStateList:[],//订单状态
      CardSubjectList:[],//卡主题
      CardTechnologyList:[],//卡工艺
      BackgroudColorList:[],//背景颜色
      rules: {
        name: [
          { required: true, message: "请填写正确的子系统名称", trigger: "blur" }
        ],
        coding: [
          { required: true, message: "请填写正确的子系统编码", trigger: "blur" }
        ]
      }
    };
  },
  mounted(){
          // 订单状态
    getOrderStateList().then(res=>{
      if(res.code===200){
        this.OrderStateList=res.data
      }
    })
    //  卡主题
    findCardSubjectList().then(res=>{
      if(res.code===200){
        this.CardSubjectList=res.data
      }
    })
    // 卡工艺
    findCardTechnologyList().then(res=>{
      if(res.code===200){
        this.CardTechnologyList=res.data
      }
    })
    // 背景颜色
    findBackgroudColorList().then(res=>{
      if(res.code===200){
        this.BackgroudColorList=res.data
      }
    })
  },
  methods: {
    // 修改头
    examine( id) {
        getOrderDetail({id}).then(res=>{
            if(res.code===200){
                this.sizeForm={
                    ...res.data
                }
            }
        })
    },
    // 返回
    upper() {
      this.$parent.flag = true;
    }
  }
};
</script>

<style lang="scss" scoped>
.particulars_item {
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
.particulars_main {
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