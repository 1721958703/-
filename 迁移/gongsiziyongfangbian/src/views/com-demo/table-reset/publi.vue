<template>
  <div class="publi">
    <table>
      <td>{{this.data.orderNum}} {{this.data.time}}</td>
      <td
        v-for="(item1,index1) in this.data.list"
        :key="index1"
      >{{item1.courseName}} {{item1.teacherName}}</td>
    </table>
  </div>
</template>
<script>
export default {
  props: ["data"],
  components: {},
  data() {
    return {};
  },
  computed: {},
  methods: {},
  created() {
    // console.log(this.data);
  },
  mounted() {}
};
</script>
<style scoped lang="scss">
.publi {
  height: 50px;
  table {
    display: flex;
    text-align: center;
    border: 1px solid #ccc;
    td {
      font-size: 15px;
      flex: 1;
      height: 100%;
      border-right: 1px solid #ccc;
      line-height: 50px;
    }
  }
}
</style>