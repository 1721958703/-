<template>
  <div class="mod-menu">
      <TitleBar></TitleBar>
    <el-form :inline="true" :model="dataForm">
      <el-form-item>
        <el-button type="primary" @click="addOrUpdateHandle()">新增</el-button>
      </el-form-item>
    </el-form>
    <el-table :data="dataList" border row-key="menuId" @expand-change="toggle" :expand-row-keys="expandArr" style="width: 100%;">
      <el-table-column prop="functionName" header-align="center" align="left" width="280" fixed="left" label="菜单名称"></el-table-column>
      <!-- <el-table-column prop="type" header-align="center" align="center" label="类型">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.functionType == 0" size="small" type="success">菜单</el-tag>
          <el-tag v-else-if="scope.row.functionType == 1" size="small" type="info">按钮</el-tag>
        </template>
      </el-table-column> -->
      <el-table-column prop="functionIndex" header-align="center" align="center" label="排序号"></el-table-column>
      <el-table-column prop="functionUri" header-align="center" align="left" width="150" :show-overflow-tooltip="true" label="菜单URL"></el-table-column>
      <!-- <el-table-column prop="requestUrl" header-align="center" align="left" :show-overflow-tooltip="true" label="授权标识"></el-table-column> -->
      <!-- <el-table-column prop="subsystemCode" header-align="center" align="center" :show-overflow-tooltip="true" label="所属子系统"></el-table-column> -->
      <!-- <el-table-column prop="functionCode" header-align="center" align="center" :show-overflow-tooltip="true" label="functionCode"></el-table-column>
      <el-table-column prop="icon" header-align="center" align="center" :show-overflow-tooltip="true" label="菜单图标">
        <template slot-scope="scope">
          <i :class="scope.row.icon"></i>
        </template>
      </el-table-column> -->
      <el-table-column fixed="right" header-align="center" align="center" width="120" label="操作">
        <template slot-scope="scope">
          <el-button :disabled="scope.row.menuId==1?true:false" type="text" size="small" @click="addOrUpdateHandle(scope.row)">修改</el-button>
          <el-button :disabled="scope.row.menuId==1?true:false" type="text" size="small" @click="deleteHandle(scope.row.menuId)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 弹窗, 新增 / 修改 -->
    <add-or-update v-if="addOrUpdateVisible" @close="addOrUpdateVisible=false" ref="addOrUpdate" @refreshDataList="getMenuListHand"></add-or-update>
  </div>
</template>
<script type="text/javascript">
import AddOrUpdate from "./MenuAddOrUpdate";
import { treeDataTranslate } from "@/utils/index";
import { getMenuList,deleteMenu } from "@/api/systemManagement/menuManagement.js";
export default {
  data() {
    return {
      dataForm: {},
      dataList: [],
      expandArr: [],
      dataListLoading: false,
      addOrUpdateVisible: false,
    };
  },
  components: {
    AddOrUpdate
  },
  mounted() {
    this.getMenuListHand();
  },
  methods: {
    toggle(item, expanded) {
      if (expanded) {
        this.expandArr.push(item.id);
      } else {
        this.expandArr = this.expandArr.filter(list => {
          return item.id != list;
        });
      }
    },
    // 获取接口数据列表
    getMenuListHand() {
      getMenuList().then(res=>{
        if(res && res.code == "200"){
            let menu = res.data || [];
            menu.sort((a, b) => {
              return a.functionIndex*1 - b.functionIndex*1;
            });
            this.dataList = treeDataTranslate(menu, "menuId", "functionParent");
        }
      })
    },
    // 新增 / 修改
    async addOrUpdateHandle(item) {
      this.addOrUpdateVisible = true;
      this.$nextTick(() => {
        if(item){
          this.$refs.addOrUpdate.init(item || {});
        }else{
          this.$refs.addOrUpdate.init();
        }
        
      });
    },
    // 删除
    deleteHandle(row) {
      this.$confirm('此操作将永久删除该菜单, 是否继续?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          deleteMenu({menuId:row}).then(res=>{
              if(res.code==200){
                this.$notify({
                  title: "操作成功",
                    message:"",
                    type: "success"
                  });
                  this.getMenuListHand();
              }
          })
        }).catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          });          
        });
      
    }
  },
  computed: {
    ocptoken() {
      return this.$store.state.user.ocptoken;
    }
  }
};
</script>