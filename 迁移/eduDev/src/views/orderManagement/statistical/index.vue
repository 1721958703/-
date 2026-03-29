<template>
    <div class="orderInquiry">
        <div v-if="flag">
            <titleBar></titleBar>
            <el-form ref="form" :model="sizeForm">
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="银行编号:" label-width="120px">
                            <el-input v-model="sizeForm.bankCode" placeholder="银行编号"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                         <el-form-item label="订单状态:" label-width="120px">
                              <el-select v-model="sizeForm.orderStatus" placeholder="请选择">
                                <el-option label="全部" value></el-option>
                                <el-option v-for="(item) in OrderStateList" :key="item.code" :label="item.name" :value="item.code"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="卡号类型:" label-width="120px">
                            <el-select v-model="sizeForm.cardType" placeholder="请选择">
                                <el-option label="借记卡" value="1"></el-option>
                                <el-option label="信用卡" value="2"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                   <el-row>
                    <el-col :span="8">
                        <el-form-item label="开始日期：" label-width="120px">
                            <el-date-picker v-model="sizeForm.beginDate" :picker-options="starTime" type="date" placeholder="选择日期" format="yyyy 年 MM 月 dd 日" value-format="yyyy-MM-dd">
                            </el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="结束日期：" label-width="120px">
                            <el-date-picker v-model="sizeForm.endDate" :picker-options="endTime" type="date" placeholder="选择日期" format="yyyy 年 MM 月 dd 日" value-format="yyyy-MM-dd">
                            </el-date-picker>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item style="text-align:right;">
                            <el-button plain type="primary" @click="inquire(1)">查询</el-button>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                        <el-form-item>
                           
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <el-form ref="form1" :model="sizeForm">
                <el-row>
                <el-col :span="24">
                    <div style="text-align:right">
                        <el-form-item>
                            <!-- <el-button plain type="primary" @click="print">打印预览</el-button> -->
                            <el-button plain type="primary" @click="expor">导出EXCEL</el-button>
                        </el-form-item>
                    </div>
                </el-col>
            </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-table v-loading="loading" max-height="390" :data="tableData" border style="width: 100%">
                          <el-table-column type="expand">
                            <template slot-scope="scope">
                                <el-table :data="scope.row.bankCardNumModel" stripe style="width: 100%">
                                   <el-table-column prop="orderStatusName" label="订单状态" > </el-table-column>
                                  <!-- <el-table-column prop="bankCode" label="银行编号" > </el-table-column> -->
                                  <el-table-column :formatter="cardAmt" prop="cardAmt" label="卡金额(元)"> </el-table-column>
                                  <el-table-column prop="cardNum" label="卡号数量"> </el-table-column>
                                </el-table>
                            </template>
                            </el-table-column>
                            <el-table-column prop="bankCode" label="银行编号" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="bankName" label="银行名称" header-align="center" align="center">
                            </el-table-column>
                            <!-- <el-table-column prop="cardType" label="卡号类型" header-align="center" align="center">
                            </el-table-column> -->
                            <el-table-column prop="cardTypeName" label="卡类型" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="cardPrice" label="单价(元)" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="cardTotalNum" label="订单数量" header-align="center" align="center">
                            </el-table-column>
                            <!-- <el-table-column prop="bankCardNumModel" :formatter="orderStatus_type" label="交易数量"  header-align="center" align="center">
                            </el-table-column> -->
                            <el-table-column prop="totalAmt" label="总金额(元)" align="center" header-align="center">
                            </el-table-column>
                            <el-table-column prop="refundAmt" label="退款金额(元)" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="earningsAmt" label="总收益(元)" header-align="center" align="center">
                            </el-table-column>
                            <!-- <el-table-column label="操作" header-align="center" align="center">
                                <template slot-scope="scope">
                                    <el-button @click="handleClick(scope.row)" type="text">详情</el-button>
                                    <el-button @click="delClick(scope.row)" type="text">删除</el-button>
                                </template>
                            </el-table-column> -->
                        </el-table>
                    </el-col>
                </el-row>
                <!-- <el-row>
                    <el-col :span="24" class="col_pagination">
                        <el-pagination class="el_pagination" @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage" :page-sizes="[10, 20, 50, 100]" :page-size="sizeChange" layout="total, sizes, prev, pager, next, jumper" :total="total">
                        </el-pagination>
                    </el-col>
                </el-row> -->
            </el-form>
        </div>
    </div>
</template>

<script>
import {getStatisticsCardInfo,exportStatisticsCardInfo} from '@/api/orderManagement/statistical.js'
import {getOrderStateList} from '@/api/common'
import { getNowFormatDate } from "@/utils";

export default {
  data() {
    return {
      loading:false,
      flag: true,
      currentPage: 1,
      sizeChange: 10,
      total:0,
      sizeForm: {
        bankCode: "", //银行编号
        orderStatus: "", //订单状态
        cardType: "1",//卡号类型
        beginDate:"",//开始时间
        endDate:"",//结束时间
      },
      tableData:[],
      OrderStateList:[],
      orderStatus_type:(row)=>{
        // for (let index = 0; index < this.OrderStateList.length; index++) {
        //   if( this.OrderStateList[index].code===row.orderStatus){
        //     return  this.OrderStateList[index].name
        //   }
        // }
        return row.bankCardNumModel.length
      },
      cardAmt:(row)=>{
        return row.cardAmt/100
      },
      starTime: {
        disabledDate: time => {
          let curDate = new Date(this.sizeForm.endDate).getTime()
            ? new Date(this.sizeForm.endDate).getTime()
            : Date.now();
          let three = 90 * 24 * 3600 * 1000;
          if (
            new Date(this.sizeForm.beginDate).getTime() + three <
            new Date(this.sizeForm.endDate).getTime()
          ) {
            this.sizeForm.endDate = "";
          }
          if (this.sizeForm.endDate != "") {
            return time.getTime() > Date.now() || time.getTime() > curDate;
          } else {
            return time.getTime() > Date.now();
          }
        }
      },
      endTime: {
        disabledDate: time => {
          let curDate = new Date(this.sizeForm.beginDate).getTime()- 1 * 24 * 3600 * 1000;
          let three = 90 * 24 * 3600 * 1000;
          let date = curDate ? curDate + three : Date.now();
          return time.getTime() < curDate || time.getTime() > date;
        }
      }
  
    };
  },
  components: {  },
  mounted(){
    this.sizeForm.beginDate = getNowFormatDate("fiext");
    this.sizeForm.endDate = getNowFormatDate();
    this.inquire()
    // 订单状态
    getOrderStateList().then(res=>{
      if(res.code===200){
        this.OrderStateList=res.data
      }
    })
  },
  methods: {
    // 查询
    inquire(id) {
      if(id)this.currentPage=1
      this.loading=true
      let params={
        pageIndex:this.currentPage,
        pageSize:this.sizeChange,
        ...this.sizeForm
      }
      getStatisticsCardInfo(params).then(res=>{
        if(res&&res.code===200&&res.data){
          this.tableData=res.data
          // this.total=res.data.totalCount
        }else{
          this.tableData=[]
          // this.total=0
        } this.loading=false
      })
    },
    // 打印预览
    print() {
      console.log("account打印预览");
    },
    // 导出excel
    expor() {
      let params={
        pageIndex:this.currentPage,
        pageSize:this.sizeChange,
        ...this.sizeForm
      }
      exportStatisticsCardInfo(params)
      console.log("account导出excel");
    },
    // 查看
    handleClick(data) {
      this.flag = false;
      this.$nextTick(()=>{
        this.$refs.particulars.examine(data.id)
      })
      // this.$refs.particulars.examine(data.id)
      
    },
    // 删除
    delClick(){

    },
    // 每页条数
    handleSizeChange(val) {
     this.sizeChange=val
       this.inquire()
    },
    handleCurrentChange(val) {
       this.currentPage=val
       this.inquire()
    },
  },
  computed:{
  }
};
</script>

<style lang="scss" scoped>
.orderInquiry {
  width: 100%;
}
.el_pagination {
  margin: 0;
}
.col_pagination {
  border: 1px solid #f2f2f2;
  margin: 10px 0 0 0;
  height: 47px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}
</style>