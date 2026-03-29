<template>
    <div class="addUser">
        <div v-if="flag">
            <titleBar></titleBar>
            <el-form ref="form1" :model="sizeForm">
            <el-row>
                <el-col :span="24">
                    <div >
                        <el-form-item>
                            <el-button plain type="primary" @click="addUser">添加背景</el-button>
                        </el-form-item>
                    </div>
                </el-col>
            </el-row>
                 <el-row>
                    <el-col :span="24">
                        <el-table v-loading="loading" max-height="400" :data="tableData" border style="width: 100%">
                            <el-table-column prop="hexCode" label="颜色编码" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="pantoneCode" label="潘通色值" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="nameCN" label="中文名称" header-align="center" align="center">
                            </el-table-column>
                            <el-table-column prop="isUsed" label="是否可用" header-align="center" align="center">
                                <template slot-scope="scope">
                                    {{scope.row.isUsed==1?"可用":"不可用"}}
                                </template>
                            </el-table-column>
                            <el-table-column label="操作" header-align="center" align="center">
                                <template slot-scope="scope">
                                    <el-button @click="modification(scope.row)" type="text">修改</el-button>
                                </template>
                            </el-table-column>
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
        <Item ref="addUser" v-else />
    </div>
</template>

<script>
import {findBackgroudColorList} from '@/api/dataDictionary/bankBranch.js'

import Item from "./addUser";
export default {
  data() {
    return {
      loading:false,
      flag: true,
      currentPage: 1,
      sizeChange: 10,
      total:0,
      sizeForm: {
        bankName: "", //银行名称
        bankCode: "", //银行编码
      },
      tableData: [],
    };
  },
  components: { Item },
  mounted(){
    this.inquire()
  },
  methods: {
    // 查询
    inquire(id) {
      if(id)this.currentPage=1
      this.loading=true
      findBackgroudColorList().then(res=>{
        if(res&&res.code===200&&res.data){
          this.tableData=res.data
          // this.total=res.data.totalCount
        }else{
          this.tableData=[]
          // this.total=0
        } this.loading=false
      })
    },
    // 添加用户
    addUser() {
        this.flag = false;
    },
   // 修改
    modification(data){
      this.flag = false;
      this.$nextTick(()=>{
        this.$refs.addUser.initmodification(data)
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