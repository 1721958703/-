<template>
  <div class="eamClass">
      <!-- 主页面 -->
    <div v-if="orderDetailsIsShow">
        <titleBar></titleBar>  
        <!-- 顶部form表单 -->
        <el-form :model="formData" class="search-form--wrap" label-width="100px">
        <el-row>
            <el-col :span="8">
                <el-form-item label="学校名称：" prop="schoolId">
                    <el-select v-model="formData.schoolId" clearable placeholder="请选择学校名称">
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
                <el-form-item label="订单编号：" prop="orderCode">
                    <el-input v-model="formData.orderCode"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="学员姓名：" prop="studentName">
                    <el-input v-model="formData.studentName"></el-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="8">
                <el-form-item label="支付渠道：" prop="payType">
                    <el-select v-model="formData.payType" clearable placeholder="请选择支付渠道">
                    <el-option label="全部" value="0"></el-option>
                    <el-option label="小学" value="1"></el-option>
                    </el-select>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="订单状态：" prop="orderState">
                    <el-select v-model="formData.orderState" clearable placeholder="请选择订单状态">
                    <el-option label="全部" value="0"></el-option>
                    <el-option label="小学" value="1"></el-option>
                    </el-select>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="开始日期：" prop="startTime">
                    <el-date-picker v-model="formData.startTime" type="date" placeholder="选择日期" format="yyyy-MM-dd" value-format="yyyy-MM-dd"></el-date-picker>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="8">
                <el-form-item label="结束日期：" prop="endTime">
                    <el-date-picker v-model="formData.endTime" type="date" placeholder="选择日期" format="yyyy-MM-dd" value-format="yyyy-MM-dd"></el-date-picker>
                </el-form-item>
            </el-col>
            <el-col :span="16">
                <el-form-item style="text-align:right;">
                <el-button plain type="primary" @click="queryAbout">查询</el-button>
            </el-form-item>
            </el-col>
        </el-row>
        <!-- button按钮区 -->
        <el-row>
            <el-col :span="24">
                <el-form-item style="text-align:right;">
                    <el-button plain type="primary" @click="printPreview">打印预览</el-button>
                    <el-button plain type="primary" @click="exportExcel">导出EXCEL</el-button>
                </el-form-item>
            </el-col>
        </el-row>
        </el-form>
        
        <!-- 表格组件 -->
        <div id="print">
            <el-table
            :data="tableData"
            border
            v-loading="loading"
            >
            <el-table-column
                prop="orderCode"
                header-align="center"
                align="center"
                label="订单编号">
            </el-table-column>
            <el-table-column
                prop="payAmt"
                header-align="center"
                align="center"
                label="订单金额（元）">
            </el-table-column>
            <el-table-column
                prop="createTime"
                header-align="center"
                align="center"
                label="下单时间">
            </el-table-column>
            <el-table-column
                prop="payTime"
                header-align="center"
                align="center"
                label="支付时间">
            </el-table-column>
            <el-table-column
                prop="studentName"
                header-align="center"
                align="center"
                label="学员姓名">
            </el-table-column>
            <el-table-column
                prop="studentPhone"
                header-align="center"
                align="center"
                label="联系电话">
            </el-table-column>
            <el-table-column
                prop="payType"
                header-align="center"
                align="center"
                label="支付渠道">
            </el-table-column>
            <el-table-column
                prop="orderState"
                header-align="center"
                align="center"
                label="订单状态">
            </el-table-column>
            <el-table-column
            label="操作" align="center">
                <template slot-scope="scope">
                    <el-button type="text" size="small" @click="searchOrder(scope.row)">查看</el-button>
                    <el-button type="text" size="small" @click="deleteColumn(scope.row.classCode)">删除</el-button>
                </template>
            </el-table-column>
            </el-table>
        </div>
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
    </div>
    <!-- 新增和修改 -->
    <orderDetails ref="orderDetails" v-if="!orderDetailsIsShow"></orderDetails>
  </div>
</template>
<script>
import orderDetails from "./orderDetails";
import { getDropDownList} from "@/api/eam/select";
export default {
    components: {
        orderDetails
    },
  data() {
    return {
      orderDetailsIsShow:true,
      formData: {
        schoolId: "",//学校名称
        orderCode: "",//订单编号
        studentName: "",
        payType: "",
        orderState: "",
        startTime: "",
        endTime: ""
      },
      extIdNameArr:[],
      tableData: [
        {
          orderState: "已付款"
        }
      ],
      loading:true,
      pageIndex: 1,
      pageSize: 10,
      total: 0
    };
  },
  activated (){
     this.orderDetailsIsShow=true
     this.queryAbout()
     this.extIdName()
   },
  computed: {},
  methods: {
    // 查询
    queryAbout() {
     
    },
    
    //查询
    searchOrder(id) {
        this.orderDetailsIsShow=false
        this.$nextTick(() => {
            this.$refs.orderDetails.orderDetails(id)
        })
        // this.$router.push({name:'sam/course/orderDetails'})
        
    },
    //删除
    deleteColumn(id){
        console.log(id)
        this.$confirm('确定删除该条数据?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$notify({
            message: '删除成功',
            type: 'success'
          });
        })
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
      
    },
     // 打印预览
    printPreview() {
      console.log("打印预览");
      var print= document.getElementById('print');
      var newContent = print.innerHTML;
      var oldContent = document.body.innerHTML;
      document.body.innerHTML = newContent;
      document.getElementsByTagName('body')[0].style.zoom=0.92;
      window.print();
      window.location.reload();
      //将原有页面还原到页面
      document.body.innerHTML = oldContent;
      return false;
    },
    // 导出excel
    exportExcel() {
      console.log("导出excel");
    },
    // 每页数
    sizeChangeHandle (val) {
        this.pageSize = val
        this.pageIndex = 1
        this.queryAbout()
    },
    // 当前页
    currentChangeHandle (val) {
        this.pageIndex = val
        this.queryAbout()
    }
  },
  
  created() {},
  mounted() {}
};
</script>
<style lang="scss" scoped>

</style>