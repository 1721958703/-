<template>
    <div class="addUser">
        <div v-if="flag">
            <titleBar  title="银行支行"></titleBar>
            <el-form ref="form" :model="sizeForm">
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="银行名称:" label-width="120px">
                            <el-input v-model="sizeForm.bankName" placeholder="银行名称"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="联系人:" label-width="120px">
                            <el-input v-model="sizeForm.name" placeholder="联系人"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="手机号:" label-width="120px">
                            <el-input v-model="sizeForm.phoneNumber" placeholder="手机号"></el-input>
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
                        <el-form-item style="text-align:right;">
                            <el-button plain type="primary" @click="inquire(1)">查询</el-button>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <el-form ref="form1" :model="sizeForm">
                <el-row>
                <el-col :span="24">
                    <!-- style="text-align:right" -->
                    <div >
                        <el-form-item>
                            <el-button plain type="primary" @click="addUser">添加总行</el-button>
                            <!-- <el-button plain type="primary" @click="expor">导出EXCEL</el-button> -->
                        </el-form-item>
                    </div>
                </el-col>
            </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-table v-loading="loading" max-height="450" :data="tableData" border style="width: 100%">
                            <el-table-column prop="bankName" label="银行名称" header-align="center" align="center">
                            </el-table-column>
                            <!-- <el-table-column prop="bankCode" label="银行编码" header-align="center" align="center">
                            </el-table-column> -->
                            <el-table-column prop="name" label="银行联系人姓名" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="phoneNumber" label="银行联系人手机号" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="address" label="银行地址" header-align="center" align="center">
                            </el-table-column>
                            <!-- <el-table-column prop="userState" label="用户状态" header-align="center" align="center">
                                <template slot-scope="scope">
                                    {{scope.row.userState==1?"可用":"禁用"}}
                                </template>
                            </el-table-column> -->
                            <el-table-column label="操作" header-align="center" align="center">
                                <template slot-scope="scope">
                                    <el-button @click="modification(scope.row)" type="text">修改</el-button>
                                    <el-button @click="particulars(scope.row)" type="text">详情</el-button>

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
        <Item ref="addUser" v-if="Itemflag" />
        <Particulars ref="Particulars" v-if="ParticularsFlig"></Particulars>
    </div>
</template>

<script>
import {findBankList} from '@/api/dataDictionary/bankBranch.js'

import Item from "./addUser";
import Particulars from "./particulars";
export default {
  data() {
    return {
      Itemflag:false,
      ParticularsFlig:false,
      loading:false,
      flag: true,
      currentPage: 1,
      sizeChange: 10,
      total:0,
      sizeForm: {
        bankName: "", //银行名称
        name: "", //联系人
        phoneNumber:"",//手机号
      },
      tableData: [],
      OrderStateList:[],
      orderStatus_type:(row)=>{
        for (let index = 0; index < this.OrderStateList.length; index++) {
          if( this.OrderStateList[index].code===row.orderStatus){
            return  this.OrderStateList[index].name
          }
        }
      }
    };
  },
  components: { Item ,Particulars},
  mounted(){
    this.inquire()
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
      findBankList(params).then(res=>{
        if(res&&res.code===200&&res.data.beanList){
          this.tableData=res.data.beanList
          this.total=res.data.totalCount
        }else{
          this.tableData=[]
          this.total=0
        } this.loading=false
      })
    },
    // 添加用户
    addUser() {
        this.flag = false;
        this.Itemflag = true;
    },
    // 导出excel
    expor() {
      console.log("account导出excel");
    },
    // 详情
    particulars(data){
        this.flag = false;
        this.ParticularsFlig = true;
        this.$nextTick(()=>{
        this.$refs.Particulars.ParticularsFlig(data)
      })
    },
   // 修改
    modification(data){
      this.flag = false;
      this.ParticularsFlig = true;
      this.$nextTick(()=>{
        this.$refs.Particulars.initmodification(data)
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
  },
  computed:{
  }
};
</script>

<style lang="scss" scoped>
.addUser {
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