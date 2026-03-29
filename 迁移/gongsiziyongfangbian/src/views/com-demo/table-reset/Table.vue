<template>
  <div
    class="table"
    @click="ontable"
  >{{this.data.name}}:{{this.data.startTime}}-{{this.data.endTime}}</div>
</template>

<script>
export default {
  props: ["data", "q"],
  data() {
    return {};
  },
  components: {},
  mounted() {},
  activated() {},
  created() {
    // console.log(this.data,this.q);
  },
  methods: {
    ontable() {
      // this.$nextTick(() => {
      //   this.$refs.addupdata.init(id);
      // });
      // console.log(111);
    }
  }
};
</script>
<style scoped lang="scss">
.table {
  height: 50px;
  text-align: center;
  line-height: 50px;
  border-bottom: 1px solid #ccc;
  border-left: 1px solid #ccc;
  border-right: 1px solid #ccc;
  font-size: 15px;
}
</style>
