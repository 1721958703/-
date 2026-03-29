<template>
  <div>
    <!-- 头部标题 -->
    <titleBar :title="!addForm.id ? '新增教室信息' : '修改教室信息'"></titleBar>
    <el-form
      :model="addForm"
      :rules="rules"
      ref="addForm"
      class="demo-form-inline"
      label-width="120px"
    >
      <!-- 学校名称,校区名称,教学楼名称 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="学校名称:" prop="extId">
            <el-select v-model="addForm.extId" placeholder="学校名称">
              <el-option
                :label="item.dictValue"
                :value="item.dictCode"
                v-for="(item,index) in extIdNameArr"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="校区名称:" prop="campusId">
            <el-select v-model="addForm.campusId" placeholder="校区名称">
              <el-option label="全部" value="1"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="教学楼名称:" prop="buildingName">
            <el-input v-model="addForm.buildingName"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 教室名称,教室类型，所在楼层 -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="教室名称:" prop="classroom">
            <el-input v-model="addForm.classroom"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="教室类型:" prop="type">
            <el-select v-model="addForm.type" placeholder="教室类型">
              <el-option
                :label="item.dictValue"
                :value="item.dictCode"
                v-for="(item,index) in classroomType"
                :key="index"
              ></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="所在楼层:" prop="floor">
            <el-input v-model="addForm.floor"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 面积,座位数 ,备注-->
      <el-row>
        <el-col :span="8">
          <el-form-item label="面积:" prop="squareMeasure">
            <el-input v-model="addForm.squareMeasure"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="座位数:" prop="seatNum">
            <el-input v-model="addForm.seatNum"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="备注:" prop="remarkMsg">
            <el-input type="textarea" v-model="addForm.remarkMsg" rows="1"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 状态， -->
      <el-row>
        <el-col :span="8">
          <el-form-item label="状态:" prop="state">
            <el-select v-model="addForm.state" placeholder="请选择状态">
              <el-option label="可用" value="0"></el-option>
              <el-option label="禁用" value="1"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <!-- 提交,取消 -->
      <el-row>
        <div style="text-align:right;">
          <el-button type="primary" @click="submit">提交</el-button>
          <el-button @click="cancel">取消</el-button>
        </div>
      </el-row>
    </el-form>
  </div>
</template>
<script>
import { assignment } from "@/utils/publicMethod";
import { getDataById, addData, updateData } from "@/api/sam/classroom";
import { getDataListByTypeArray } from "@/api/common/dicLists";

export default {
  data() {
    return {
      dialogFormVisible: false,
      addForm: {
        id: 0,
        buildingName: "", //教学楼名称
        classroom: "", //教室名称
        floor: "", //所在楼层
        squareMeasure: "", //面积
        seatNum: "", //座位数
        extId: "", //所属学校
        campusId: "", //所属校区
        remarkMsg: "", //备注信息
        type: "", //教室类型
        state: "" //状态
      },
      classroomType: [], //教室类型
      extIdNameArr: [], //学校名称
      rules: {
        buildingName: [
          { required: true, message: "请填写正确的教学楼名称", trigger: "blur" }
        ],
        classroom: [
          { required: true, message: "请填写正确的教室名称", trigger: "blur" }
        ],
        floor: [
          { required: true, message: "请填写正确的楼层", trigger: "blur" }
        ],
        squareMeasure: [
          { required: true, message: "请填写教室面积", trigger: "blur" }
        ],
        seatNum: [{ required: true, message: "请填写座位数", trigger: "blur" }]
      }
    };
  },
  created() {
    this.TypeName();
  },
  methods: {
    //提交正则校验
    async submit(formName) {
      this.$refs["addForm"].validate(valid => {
        if (valid) {
          if (this.addForm.id) {
            //更改的时候
            this.change();
          } else {
            //新添加的时候
            this.add();
          }
        } else {
          return false;
        }
      });
    },
    //获取教室类型,
    TypeName() {
      getDataListByTypeArray({ type: ["JSLX"] }).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.classroomType = data.JSLX;
          this.extIdNameArr = data.METHOD_SAM_SCHOOLLIST;
        }
      });
    },
    //添加
    async add() {
      let res = await addData(this.addForm);
      let data = res.data;
      // console.log(res);
      if (res && res.rsCode == "AAAAAAA") {
        this.$notify({
          title: "成功",
          message: "新增成功",
          type: "success"
        });
        this.$emit("clickBack", true);
      }
    },
    //修改
    async change() {
      let res = await updateData(this.addForm);
      let data = res.data;
      // console.log(res);
      if (res && res.rsCode == "AAAAAAA") {
        this.$notify({
          title: "成功",
          message: "修改成功",
          type: "success"
        });
        this.$emit("clickBack", true);
      }
    },
    //返回
    cancel() {
      this.$emit("clickBack", true);
    },
    //根据id获取数据
    async init(id) {
      this.addForm.id = id || "";
      this.$refs["addForm"].resetFields();
      //id存在为编辑
      if (this.addForm.id) {
        let res = await getDataById({ id: this.addForm.id });
        // console.log(res);
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          assignment(this.addForm, data);
        }
      } else {
        //id不存在为新增
        assignment(this.addForm, {});
      }
    }
  }
};
</script>