<template>
  <div class="autoClass">
    <!-- 首部标题 -->
    <titleBar></titleBar>
    <!-- 顶部form表单 -->
    <el-form :model="dataForm" class="demo-form-inline">
      <!-- 学校名称,学年学期,班级名称 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="学校名称:" label-width="120px">
            <el-select v-model="dataForm.extId" placeholder="学校名称">
              <el-option label="北京市海淀区实验小学" value="北京市海淀区实验小学"></el-option>
              <el-option label="北京市朝阳区实验小学" value="北京市朝阳区实验小学"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="学年学期:" label-width="120px">
            <el-select v-model="dataForm.termId" placeholder="学年学期">
              <el-option label="居民身份证" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label-width="120px">
            <el-button plain type="primary" @click="begin()">开始</el-button>
            <el-button plain type="primary" @click="over()">结束</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>
<script>
export default {
  props: {},
  components: {},
  data() {
    return {
      dataForm: {
        extId: "", //学校名称
        termId: "" //学年学期id
      }
    };
  },
  computed: {},
  methods: {
    //开始
    begin() {
      console.log("自动排课---开始");
    },
    //结束
    over() {
      console.log("自动排课--结束");
    }
  },
  created() {},
  mounted() {}
};
</script>
<style scoped lang="">
</style>