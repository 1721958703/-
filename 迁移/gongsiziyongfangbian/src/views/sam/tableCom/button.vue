<template>
  <div class="buttonS">
    <el-row>
      <el-col :span="12">
        <el-form-item size="large" label-width="30px">
          <el-button
            plain
            type="primary"
            @click="clickTO(item)"
            v-for="(item,index) in ButtonSL"
            :key="index"
          >{{item.title}}</el-button>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <div style="text-align:right;">
          <el-form-item size="large" label-width="30px">
            <el-button
              plain
              type="primary"
              @click="clickTO(item)"
              v-for="(item,index) in ButtonSR"
              :key="index"
            >{{item.title}}</el-button>
          </el-form-item>
        </div>
      </el-col>
    </el-row>
  </div>
</template>
<script>
export default {
  props: ["ButtonSL", "ButtonSR", "go"],
  components: {},
  data() {
    return {};
  },
  computed: {},
  methods: {
    clickTO(item) {
      console.log(item);
      if (item.title == "新增") {
        console.log("studet新增");
        this.$router.replace({
          name: this.go,
          params: ""
        });
      }
    }
  },
  created() {},
  mounted() {}
};
</script>
<style scoped lang="">
</style>