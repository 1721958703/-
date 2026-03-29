<template>
  <div class="timeTableDay">
    <table>
      <tr>
        <th v-for="(item,index) in data" :key="index">{{item.week}} {{item.dataTime}}</th>
      </tr>
    </table>
  </div>
</template>
<script>
import { getDay } from "@/api/sam/timeTable.js";
export default {
  components: {},
  data() {
    return {
      data: []
    };
  },
  computed: {},
  methods: {
    async getData() {
      let res = await getDay();
      if (res.rsCode == "AAAAAAA") {
        let data = res.data;
        this.data = data;
        // console.log(this.data);
      }
    }
  },
  created() {
    this.getData();
  },
  mounted() {}
};
</script>
<style scoped lang="scss">
.timeTableDay {
  height: 50px;
  table {
    width: 100%;
    height: 50px;
    border-right: 1px solid #ccc;
    tr {
      width: 100%;
      height: 50px;
      display: flex;
      align-items: center;
      th {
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
}
</style>