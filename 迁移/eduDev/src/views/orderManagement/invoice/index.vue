<template>
    <div class="orderInquiry">
        <div>
            <titleBar></titleBar>
            <el-form ref="form" :model="sizeForm">
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="订单编号:" label-width="120px">
                            <el-input v-model="sizeForm.orderNo" placeholder="订单编号"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="银行唯一号:" label-width="120px">
                            <el-input v-model="sizeForm.bankSerialNumber" placeholder="银行唯一号"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item style="text-align:right;">
                            <el-button plain type="primary" @click="inquire(1)">查询</el-button>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <el-form ref="form1" :model="sizeForm">
                <el-row>
                    <el-col :span="24">
                        <el-table v-loading="loading" max-height="500" :data="tableData" border style="width: 100%">
                            <el-table-column width="164" prop="orderNo" label="订单编号" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column width="164" prop="bankSerialNumber" label="银行唯一号" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="bankName" label="银行名称" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="cardTypeName" label="卡类型" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="orderDate" label="下单时间" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="orderStatus" label="订单状态" :formatter="orderStatus_type" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="txnAmt" label="金额(元)" align="center" header-align="center">
                            </el-table-column>
                            <el-table-column prop="cardSubjectName" label="卡主题" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column width="164" label="操作" header-align="center" align="center">
                                <template slot-scope="scope">
                                    <el-button v-if="scope.row.isInvoice==0" @click="handleClick(scope.row,1)" type="primary" size="mini">开票</el-button>
                                    <el-button v-else @click="handleClick(scope.row, 0)" type="danger" size="mini">取消开票</el-button>
                                </template>
                            </el-table-column>
                        </el-table>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24" class="col_pagination">
                        <el-pagination class="el_pagination" @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage" :page-sizes="[10, 20, 50, 100]" :page-size="sizeChange" layout="total, sizes, prev, pager, next, jumper" :total="total">
                        </el-pagination>
                    </el-col>
                </el-row>
            </el-form>
        </div>
    </div>
</template>

<script>
import {getlist,invoice} from '@/api/orderManagement/invoice.js'
import {getOrderStateList} from '@/api/common'
export default {
  data() {
    return {
      loading:false,
      currentPage: 1,
      sizeChange: 10,
      total:0,
      sizeForm: {
        orderNo: "", //订单编号
        bankSerialNumber: "", //银行唯一号
      },
      tableData: [],
      OrderStateList:[],
      multipleSelection:[],
      orderStatus_type:(row)=>{
        for (let index = 0; index < this.OrderStateList.length; index++) {
          if( this.OrderStateList[index].code===row.orderStatus){
            return  this.OrderStateList[index].name
          }
          
        }
      },
    };
  },
  mounted(){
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
      getlist(params).then(res=>{
        if(res&&res.code===200&&res.data.beanList){
          this.tableData=res.data.beanList
          this.total=res.data.totalCount
        }else{
          this.tableData=[]
          this.total=0
        } this.loading=false
      })
    },
    // 开票
    handleClick(data,num) {
        this.loading=true
        invoice({id:data.id,isInvoice:num}).then(res=>{
            this.loading=false
            if(res.code==200){
                this.inquire()
                this.$notify({
                  title: "操作成功",
                  message: "",
                  type: "success"
                });
            }
        })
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