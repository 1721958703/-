<template>
    <div class="orderInquiry">
        <div v-if="flag">
            <titleBar></titleBar>
            <el-form ref="form" :model="sizeForm" :rules="dataRule">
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
                        <el-form-item label="客户手机号:" label-width="120px" prop="moblie">
                            <el-input v-model="sizeForm.moblie" placeholder="客户手机号"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                   <el-row>
                    <el-col :span="8">
                        <el-form-item label="开始日期：" label-width="120px">
                            <el-date-picker v-model="sizeForm.startDate" :picker-options="starTime" type="date" placeholder="选择日期" format="yyyy 年 MM 月 dd 日" value-format="yyyy-MM-dd">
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
                        <el-form-item label="订单状态:" label-width="120px">
                              <el-select v-model="sizeForm.orderStatus" placeholder="请选择">
                                <el-option label="全部" value></el-option>
                                <el-option v-for="(item) in OrderStateList" :key="item.code" :label="item.name" :value="item.code"></el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                        <el-form-item>
                           <el-button plain type="primary" @click="backupsClick(1)">备份订单图片</el-button>
                           <el-button plain type="primary" @click="sendClick(1)">发送订单</el-button>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item>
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
                <!-- <el-row>
                <el-col :span="24">
                    <div style="text-align:right">
                        <el-form-item>
                            <el-button plain type="primary" @click="print">打印预览</el-button>
                            <el-button plain type="primary" @click="expor">导出EXCEL</el-button>
                        </el-form-item>
                    </div>
                </el-col>
            </el-row> -->
                <el-row>
                    <el-col :span="24">
                        <el-table tooltip-effect="dark" @selection-change="handleSelectionChange" v-loading="loading" max-height="400" :data="tableData" border style="width: 100%">
                            <el-table-column type="selection" width="35"></el-table-column>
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
                            <el-table-column prop="auditFailCause" label="审核失败原因" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="cardSubjectName" label="卡主题" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column width="164" label="操作" header-align="center" align="center">
                                <template slot-scope="scope">
                                    <el-button @click="handleClick(scope.row)" type="text">详情</el-button>
                                    <el-button :disabled="scope.row.orderStatus==1||scope.row.orderStatus==12||scope.row.orderStatus==13" @click="refundClick(scope.row)" type="text">退款</el-button>
                                    <!-- <el-button @click="backupsClickCli(scope.row)" type="text">备份订单</el-button>
                                    <el-button @click="sendClickCli(scope.row)" type="text">发送订单</el-button> -->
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
        <Item ref="particulars" v-else />
    </div>
</template>

<script>
import {getlist,manualRefund,manualSendOrderFromFactory,manualBackUp} from '@/api/orderManagement/orderInquiry.js'
import {getOrderStateList} from '@/api/common'
import { getNowFormatDate } from "@/utils";
import {ruleNum} from '@/utils/validate.js'
import Item from "./particulars.vue";
export default {
  data() {
    return {
      loading:false,
      flag: true,
      currentPage: 1,
      sizeChange: 10,
      total:0,
      sizeForm: {
        orderNo: "", //订单编号
        bankSerialNumber: "", //银行唯一号
        orderStatus: "", //订单状态
        moblie: "",//客户手机号
        startDate:"",//开始时间
        endDate:"",//结束时间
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
      starTime: {
        disabledDate: time => {
          let curDate = new Date(this.sizeForm.endDate).getTime()
            ? new Date(this.sizeForm.endDate).getTime()
            : Date.now();
          let three = 90 * 24 * 3600 * 1000;
          if (
            new Date(this.sizeForm.startDate).getTime() + three <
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
          let curDate = new Date(this.sizeForm.startDate).getTime()- 1 * 24 * 3600 * 1000;
          let three = 90 * 24 * 3600 * 1000;
          let date = curDate ? curDate + three : Date.now();
          return time.getTime() < curDate || time.getTime() > date;
        }
      },
      dataRule: {
        moblie: [
          {validator:ruleNum, trigger: 'blur'}
        ],
      },
  
    };
  },
  components: { Item },
  mounted(){
    this.sizeForm.startDate = getNowFormatDate("fiext");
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
    // 打印预览
    print() {
      console.log("account打印预览");
    },
    // 导出excel
    expor() {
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
    // 退款
    refundClick(data){
       this.$confirm('退款, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          manualRefund({id:data.id}).then(res=>{
            if(res&&res.code==200){
              this.$message({
                type: 'success',
                message: '退款成功!'
              });
              this.inquire()
            }
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          });          
        });
    },
    // 备份订单图片
    backupsClick(){
      if(!this.multipleSelection.length){
        this.$message({
          type: 'info',
          message: '请选择数据'
        }); 
        return
      }
      this.$confirm('此操作将备份订单图片 , 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          let arr = this.multipleSelection.map(item=>{return item.id}).join(",")
            manualBackUp({ids:arr}).then(res=>{
              if(res.code==200){
                this.$message({
                  type: 'success',
                  message: '备份成功!'
                });
                this.inquire()
                this.multipleSelection=[]
              }
            })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          });          
        }); 

    },
    // 发送订单到工厂
    sendClick(){
      if(!this.multipleSelection.length){
          this.$message({
            type: 'info',
            message: '请选择数据'
          }); 
          return
      }
      this.$confirm('此操作将发送订单到工厂 , 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          let arr = this.multipleSelection.map(item=>{return item.id}).join(",")
            manualSendOrderFromFactory({ids:arr}).then(res=>{
              if(res.code==200){
                this.$message({
                  type: 'success',
                  message: ' 发送成功!'
                });
                this.multipleSelection=[]
                this.inquire()
              }
            })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          });          
        });
    },
    // 备份订单图片单个
    backupsClickCli(data){
      this.$confirm('此操作将备份订单图片 , 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          let arr =[]
           arr.push(data.id)
            manualBackUp({ids:arr}).then(res=>{
              if(res.code==200){
                this.$message({
                  type: 'success',
                  message: '备份成功!'
                });
                this.inquire()
              }
            })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          });          
        });

    },
    // 发送订单到工厂单个
    sendClickCli(data){
      this.$confirm('此操作将发送订单到工厂 , 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          let arr =[]
           arr.push(data.id)
            manualSendOrderFromFactory({ids:arr}).then(res=>{
              if(res.code==200){
                this.$message({
                  type: 'success',
                  message: ' 发送成功!'
                });
                this.inquire()
              }
            })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          });          
        });
    },
    // 图片拼接
    FileUrl(data){
      
    },
    // 多选
    handleSelectionChange(val){
      this.multipleSelection = val;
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