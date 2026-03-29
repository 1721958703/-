<template>
    <div class="particulars_item">
        <titleBar title="操作详情"></titleBar>
        <div class="particulars_main">
            <el-form :model="sizeForm" :rules="rules">
                <el-row>
                    <el-col :span="8">
                        <el-form-item label="登录名:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.userName"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="操作类型:" label-width="120px" >
                            <el-input :disabled="true" v-model="sizeForm.operateType"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item label="模块名称:" label-width="120px" >
                            <el-input :disabled="true" v-model="sizeForm.moduleName"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
               
                  <el-row>
                    <el-col :span="8">
                        <el-form-item label="操作IP:" label-width="120px" >
                            <el-input :disabled="true" v-model="sizeForm.ipAddress" ></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="操作时间:" label-width="120px">
                            <el-input :disabled="true" v-model="sizeForm.operateTime"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                          <el-form-item label="请求路径:" label-width="120px">
                            <el-input :disabled="true" type="textarea" :rows="2" v-model="sizeForm.requestUrl"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="8">
                       <el-form-item label="请求参数:" label-width="120px">
                            <el-input :disabled="true" type="textarea" :rows="2" v-model="sizeForm.requestParams" >
                                <!-- <div slot="suffix">元</div> -->
                            </el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                       <el-form-item label="修改值:" label-width="120px">
                            <el-input :disabled="true" type="textarea" :rows="2" v-model="sizeForm.content"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                         <el-form-item label="返回结果:" label-width="120px">
                            <el-input :disabled="true" type="textarea" :rows="2" v-model="sizeForm.responseParams"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <el-row>
                <el-col class="button" :span="24">
                    <!-- <el-button type="primary">提交</el-button> -->
                    <el-button @click="upper" type="primary">返回</el-button>
                </el-col>
            </el-row>
        </div>
    </div>
</template>

<script>
export default {
  data() {
    return {
      flag: 0,
      sizeForm: {
       
      },
      OrderStateList:[],//订单状态
      CardSubjectList:[],//卡主题
      CardTechnologyList:[],//卡工艺
      BackgroudColorList:[],//背景颜色
      rules: {
        name: [
          { required: true, message: "请填写正确的子系统名称", trigger: "blur" }
        ],
        coding: [
          { required: true, message: "请填写正确的子系统编码", trigger: "blur" }
        ]
      }
    };
  },
  mounted(){
  },
  methods: {
    // 修改头
    examine(data) {
        this.sizeForm={
            ...data
        }
    },
    // 返回
    upper() {
      this.$parent.flag = true;
    }
  }
};
</script>

<style lang="scss" scoped>
.particulars_item {
  width: 100%;
  height: 100%;
   .borderSize {
    border-bottom: 1px dashed #f2f2f2;
    margin-bottom: 10px;
  }
  .formItem {
    span {
      margin: 0 20px 0 0;
    }
    font-weight: bold;
  }
  .formdev {
    margin: 0;
  }
}
.particulars_main {
  width: 100%;
  height: 100px;
  padding: 5px 0 5px 0;
//   border: 1px solid #f2f2ff;
}
.button {
  text-align: right;
  margin-top: 10px;
}
</style>