<template>
    <div class="mod-role search-form--wrap">
        <TitleBar></TitleBar>
        <el-form :inline="true" :model="dataForm" @keyup.enter.native="getDataList()">
            <el-form-item>
                <!-- <el-input v-model="dataForm.roleName" placeholder="角色名称" clearable></el-input> -->
            </el-form-item>
            <el-form-item>
                <!-- <el-button @click="getDataList()">查询</el-button> -->
                <el-button type="primary" @click="addOrUpdateHandle()">新增</el-button>
            </el-form-item>
        </el-form>
        <el-table :data="dataList" max-height="550" border v-loading="dataListLoading" @selection-change="selectionChangeHandle" style="width: 100%;">
            <el-table-column prop="roleName" header-align="center" align="center" label="角色名称">
            </el-table-column>
            <!-- <el-table-column prop="remark" header-align="center" align="center" label="备注">
            </el-table-column>
            <el-table-column prop="createTime" header-align="center" align="center" width="180" label="创建时间">
            </el-table-column> -->
            <el-table-column header-align="center" align="center" width="150" label="操作">
                <template slot-scope="scope">
                    <el-button type="text" size="small" @click="addOrUpdateHandle(scope.row)">修改</el-button>
                    <el-button type="text" size="small" @click="deleteHandle(scope.row.roleId)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- <el-pagination @size-change="sizeChangeHandle" @current-change="currentChangeHandle" :current-page="pageIndex" :page-sizes="[10, 20, 50, 100]" :page-size="pageSize" :total="totalPage" layout="total, sizes, prev, pager, next, jumper">
        </el-pagination> -->
        <!-- 弹窗, 新增 / 修改 -->
        <add-or-update v-if="addOrUpdateVisible" ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>
    </div>
</template>

<script>
import {roleGetlist} from '@/api/common/index.js'
import {deleteRole} from '@/api/systemManagement/role.js'
import AddOrUpdate from "./RoleAddOrUpdate";
export default {
  data() {
    return {
      dataForm: {
        roleName: ""
      },
      dataList: [],
      pageIndex: 1,
      pageSize: 10,
      totalPage: 0,
      dataListLoading: false,
      dataListSelections: [],
      addOrUpdateVisible: false
    };
  },
  components: {
    AddOrUpdate
  },
  // activated() {
  //   this.getDataList();
  // },
  mounted(){
    this.getDataList();
  },
  methods: {
    // 获取数据列表
    getDataList() {
      this.dataListLoading = true;
      roleGetlist().then(res=>{
        if(res.code==200){
            this.dataList=res.data
        }
        this.dataListLoading = false;
    })
      // var params = {
      //   page: this.pageIndex,
      //   limit: this.pageSize,
      //   roleName: this.dataForm.roleName
      // };
      // this.$API.sysuser.roleList(params).then(data => {
      //   this.dataList = data && data.code === 0 ? data.list : [];
      //   console.log(data);
      //   this.dataListLoading = false;
      // });
    },
    // 每页数
    sizeChangeHandle(val) {
      this.pageSize = val;
      this.pageIndex = 1;
      this.getDataList();
    },
    // 当前页
    currentChangeHandle(val) {
      this.pageIndex = val;
      this.getDataList();
    },
    // 多选
    selectionChangeHandle(val) {
      this.dataListSelections = val;
    },
    // 新增 / 修改
    addOrUpdateHandle(data) {
      this.addOrUpdateVisible = true;
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(data);
      });
    },
    // 删除
    deleteHandle(id) {
      this.$confirm(`确定删除?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        deleteRole({roleId:id}).then(res=>{
          if(res&&res.code==200){
             this.$notify({
                title: '操作成功',
                type: 'success'
              });
              this.getDataList();
          }
        })
      });
    }
  }
};
</script>

