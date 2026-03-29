<template>
  <div class="tableRest">
    <table class="table">
      <tr v-for="(item,index) in this.dataArr1" :key="index">
        <td
          v-if="item.type=='common'"
          @click="ontable(item.id)"
        >{{item.name}}:{{item.startTime}}-{{item.endTime}}</td>
        <template v-else>
          <td>{{item.orderNum}} {{item.time}}</td>
          <td
            v-for="(item1,index1) in item.list"
            :key="index1"
            @click="getid(item1.id)"
          >{{item1.courseName}} {{item1.teacherName}}</td>
        </template>
      </tr>
    </table>
  </div>
  <!-- <publi v-else :data="item"></publi> -->
  <!-- <r-table v-if="item.type=='common'" :data="item" @click.native="tochange(item.id)"></r-table> -->
</template>

<script>
// import Table from "./Table";
// import publi from "./publi";
export default {
  props: ["dataArr1"],
  data() {
    return {};
  },
  components: {
    // "r-table": Table, //公共时间段
    // publi //普通时间段
  },
  mounted() {},
  created() {},
  methods: {
    ontable(id) {
      this.$emit("monChange", id);
    },
    getid(id) {
      this.$emit("toChange", id);
    }
  }
};
</script>
<style scoped lang="scss">
.table {
  width: 100%;
  height: 50px;
  border-right: 1px solid #ccc;
  border-bottom: 1px solid #ccc;
  tr {
    width: 100%;
    height: 50px;
    display: flex;
    align-items: center;
    td {
      font-size: 15px;
      height: 100%;
      line-height: 50px;
      flex: 1;
      text-align: center;
      border-left: 1px solid #ccc;
      border-top: 1px solid #ccc;
    }
  }
}
</style>