<template>
  <div class="tabCom">
    <!-- 表格组件 -->
    <el-table :data="tableData" :header-cell-style="tableHeaderColor" border stripe>
      <el-table-column
        v-for="(item,index) in tableArr"
        :key="index"
        :prop="item.prop"
        :label="item.label"
      ></el-table-column>
      <el-table-column fixed="right" label="操作" width="100">
        <template slot-scope="scope">
          <el-button @click="handleClick(scope.row)" type="text" size="small">编辑</el-button>
          <el-button type="text" size="small" @click="remove(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
<script>
export default {
  // tableData:数据，tableArr：首部内容，go：每列点击跳转路由
  props: ["tableData", "tableArr", "go"],
  components: {},
  data() {
    return {};
  },
  computed: {},
  methods: {
    // 修改table header的背景色
    tableHeaderColor({ row, column, rowIndex, columnIndex }) {
      if (rowIndex === 0) {
        return "background-color: #eee;text-align: center;";
      }
    },
    //编辑
    handleClick(row) {
      this.$router.replace({
        name: this.go,
        params: row
      });
    },
    //删除
    remove(row) {
      console.log(row);
      this.$confirm("确定删除该行吗？", "确认信息", {
        distinguishCancelAndClose: true,
        confirmButtonText: "确认",
        cancelButtonText: "取消"
      })
        .then(() => {
          this.$message({
            type: "info",
            message: "确认删除"
          });
        })
        .catch(action => {
          this.$message({
            type: "info",
            message: "取消删除"
          });
        });
    }
  },
  created() {},
  mounted() {}
};
</script>
<style lang="scss">
</style>