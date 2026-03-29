<template>
    <div class="addUser">
        <div v-if="flag">
            <titleBar></titleBar>
            <el-form ref="form" :model="sizeForm">
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="用户名称:" label-width="120px">
                            <el-input v-model="sizeForm.username" placeholder="用户名称"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item label="登录名称:" label-width="120px">
                            <el-input v-model="sizeForm.loginName" placeholder="登录名称"></el-input>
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
                    </el-col>
                </el-row>
            </el-form>
            <el-form ref="form1" :model="sizeForm">
                <el-row>
                <el-col :span="24">
                    <!-- style="text-align:right" -->
                    <div >
                        <el-form-item>
                            <el-button v-if="jurisdiction" plain type="primary" @click="addUser">添加用户</el-button>
                            <!-- <el-button plain type="primary" @click="expor">导出EXCEL</el-button> -->
                        </el-form-item>
                    </div>
                </el-col>
            </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-table v-loading="loading" max-height="400" :data="tableData" border style="width: 100%">
                            <el-table-column prop="userName" label="用户名称" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="roleName" label="角色名称" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="loginName" label="用户登录名" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="userState" label="用户状态" header-align="center" align="center">
                                <template slot-scope="scope">
                                    {{scope.row.userState==1?"可用":"禁用"}}
                                </template>
                            </el-table-column>
                            <el-table-column label="操作" header-align="center" align="center">
                                <template slot-scope="scope">
                                    <el-button @click="modification(scope.row)" type="text">修改</el-button>
                                    <el-button @click="deletetion(scope.row)" type="text">删除</el-button>
                                    <el-button @click="handleClick(scope.row)" type="text">重置密码</el-button>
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
        <Item ref="addUser" v-else />
    </div>
</template>

<script>
import {getlist,resetPassword,deleteUserInfo} from '@/api/systemManagement/userManagement.js'

import Item from "./addUser";
export default {
  data() {
    return {
      jurisdiction:false,
      loading:false,
      flag: true,
      currentPage: 1,
      sizeChange: 10,
      total:0,
      id:"",
      sizeForm: {
        loginName: "", //登录名称
        username: "", //用户名称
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
  components: { Item },
  created(){
    if(JSON.parse(sessionStorage.getItem("userInfo")||"{}").level==0){
      this.jurisdiction=true
    }
  },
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
    // 添加用户
    addUser() {
        this.flag = false;
    },
    // 导出excel
    expor() {
      console.log("account导出excel");
    },
   // 修改
    modification(data){
      this.flag = false;
      this.$nextTick(()=>{
        this.$refs.addUser.initmodification(data)
      })
    },
    beforeClose(action, instance, done){
      if(action=="confirm"){
        let params = {
            userId:this.id,
            newPassword: instance.inputValue
          }
          resetPassword(params).then(res=>{
            if(res&&res.code==200){
              this.$message({
                type: 'success',
                message: '密码修改成功'
              });
            }
            this.id=""
            done()
          })
      }else{
        this.id=""
        done()
      }
    },
    // 修改密码
    handleClick(data){
      this.$confirm('此操作将重置该用户密码, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
            resetPassword({userId:data.id}).then(res=>{
              if(res&&res.code==200){
                this.$message({
                  type: 'success',
                  message: '密码修改成功'
                });
              }
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          });          
        });
      return
      this.$prompt('请输入密码', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          inputPattern: /^(?:(?=.*[0-9].*)(?=.*[A-Za-z].*)(?=.*[#!@].*))[#!@^_`0-9A-Za-z]{8,16}$/,
          // inputPattern: /\S/,
          inputErrorMessage: '8-16位字母数字加!@#组合密码',
          beforeClose:this.beforeClose
        }).then(() => {
          
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '取消修改密码'
          });       
        });
    },
    deletetion(data){
        this.$confirm('此操作将永久删除该数据, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          deleteUserInfo({userId:data.id}).then(res=>{
            if(res&&res.code==200){
              this.inquire()
              this.$message({
                type: 'success',
                message: '删除成功!'
              });              
            }
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          });          
        });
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