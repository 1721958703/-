<template>
  <div>
    <el-dialog :title="flag ? '修改' : '新增'" :close-on-click-modal="false" @closed="close()" :visible.sync="visible">
      <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmit()" label-width="110px">
        <el-form-item label="类型" prop="functionType">
          <el-radio-group v-model="dataForm.functionType">
            <el-radio v-for="(type, index) in dataForm.typeList" :label="index + ''" :key="index">{{ type }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item :label="dataForm.typeList[dataForm.functionType] + '名称'" prop="functionName">
          <el-input v-model="dataForm.functionName" :placeholder="dataForm.typeList[dataForm.functionType] + '名称'"></el-input>
        </el-form-item>
        <el-form-item label="上级菜单" :rules="dataForm.functionType !=='' ?{ required: true, message: '上级菜单不能为空', trigger: 'change' }:{}" prop="parentName">
          <el-popover ref="menuListPopover" placement="bottom-start" v-model="treeVisible" trigger="click">
            <el-tree :data="menuList" :props="menuListTreeProps" node-key="menuId" ref="menuListTree" @current-change="menuListTreeCurrentChangeHandle" :default-checked-keys="arrData" :default-expanded-keys="treeExpandKeys" :highlight-current="true" :expand-on-click-node="false"></el-tree>
          </el-popover>
          <el-input v-model="dataForm.parentName" v-popover:menuListPopover :readonly="true" placeholder="点击选择上级菜单" class="menu-list__input"></el-input>
        </el-form-item>
        <el-form-item v-if="dataForm.functionType == 0" label="菜单路由" prop="functionUri">
          <el-input v-model="dataForm.functionUri" placeholder="菜单路由"></el-input>
        </el-form-item>
        <!-- <el-form-item label="授权标识" prop="requestUrl">
          <el-input v-model="dataForm.requestUrl" placeholder="多个用逗号分隔, 如: user:list,user:create"></el-input>
        </el-form-item> -->
        <!-- <el-form-item v-if="dataForm.functionType == 0" label="菜单图标" prop="icon">
          <el-input v-model="dataForm.icon" placeholder="菜单图标"></el-input>
        </el-form-item> -->
        <!-- <el-form-item label="所属子系统" prop="subsystemCode">
          <el-input v-model="dataForm.subsystemCode" placeholder="所属子系统"></el-input>
        </el-form-item> -->
        <!-- <el-form-item label="functionCode" prop="functionCode">
          <el-input v-model="dataForm.functionCode" placeholder="functionCode"></el-input>
        </el-form-item> -->
        <el-form-item v-if="dataForm.functionType == 0" label="排序号" prop="functionIndex">
          <el-input-number v-model="dataForm.functionIndex" controls-position="right" :min="1" label="排序号"></el-input-number>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="dataFormSubmit()">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { getMenuList,addMenu,editMenu } from "@/api/systemManagement/menuManagement.js";
import { treeDataTranslate } from "@/utils";
import {ruleChinese} from '@/utils/validate.js'
export default {
  data() {
    return {
      flag:false,
      visible: false,
      treeVisible: false,
      dataRule: {
        functionName: [
          { required: true, message: "菜单名称不能为空", trigger: "blur" },
          {validator:ruleChinese, trigger: 'blur'}
        ],
        functionUri: []
      },
      menuList: [],
      treeExpandKeys: [],
      arrData:[],
      menuListTreeProps: { label: "functionName", children: "children" },
      dataForm: {
        id: "", //自身id
        functionType: "0", //类型  按钮  菜单
        typeList: ["菜单"],
        functionName: "", // name
        functionParent: "", //父级id
        parentName: "",
        functionUri: "", //url
        requestUrl: "", //权限标识
        functionIndex: 1, //排序号
        icon: "el-icon-monitor",
        functionLevel: "",

        subsystemCode: "00", //??
        functionVisible: "0", //
        functionCode: "" //此值需唯一
      }
    };
  },
  mounted() { 
    getMenuList().then(res=>{
        if(res && res.code == "200"){
            var menu = res.data || [];
            menu.sort((a, b) => {
              return a.functionIndex*1 - b.functionIndex*1;
            });
            this.menuList = treeDataTranslate(menu, "menuId", "functionParent");
        }
      })
  },
  methods: {
    close() {
      this.$emit("close");
    },
    init(row) {
      this.visible = true;
      if(row){
        this.flag = true;
          var item = JSON.parse(JSON.stringify(row)) || {};
          for (var i in item) {
            this.dataForm[i] = item[i];
          }
          this.treeExpandKeys = [row.menuId];
          this.menuListTreeSetCurrentNode()
      }
      // this.arrData = [row.menuId];
      //获取全部菜单
     
     
    },
    // 菜单树选中
    menuListTreeCurrentChangeHandle(data, node) {
      //可以先判断选中的树节点是否 可以被选中
      if (data.menuId != this.dataForm.menuId) {
        this.dataForm.functionParent = data.menuId;
        this.dataForm.parentName = data.functionName;
        var level = parseInt(data["functionLevel"]) || 0;
        this.dataForm.functionLevel = level + 1;

        var orderNumber = (data["children"] && data["children"]["length"]) || 0;
        this.dataForm["functionIndex"] = orderNumber + 1;
        this.treeVisible = false;
      }
    },
    // 初始菜单树设置当前选中节点
    menuListTreeSetCurrentNode() {
      this.$nextTick(() => {
        this.$refs.menuListTree.setCurrentKey(this.dataForm.functionParent); //设置树选中
        var checkItem = this.$refs.menuListTree.getCurrentNode() || {};
        this.dataForm.parentName = checkItem["functionName"];
        var level = parseInt(checkItem["functionLevel"]) || 0;
        this.dataForm.functionLevel = level + 1;
        if (!this.dataForm.menuId) {
          var orderNumber =
            (checkItem["children"] && checkItem["children"]["length"]) || 0;
          this.dataForm["functionIndex"] = orderNumber + 1;
        }
      });
    },
    // 图标选中
    iconActiveHandle(iconName) {
      this.dataForm.icon = iconName;
    },
    // 表单提交
    dataFormSubmit() {
      this.$refs["dataForm"].validate(valid => {
        if (valid) {
          this.addOrUpdata();
        }
      });
    },
    //提交数据
    addOrUpdata() {
      var tick = this.flag ? editMenu : addMenu;
      let params={
        functionName: this.dataForm.functionName,
        functionParent: this.dataForm.functionParent + "",
        functionUri: this.dataForm.functionUri,
        functionIndex: this.dataForm.functionIndex,
      }
      if(this.dataForm.menuId){
        params.menuId=this.dataForm.menuId
      }
        tick(params).then(res=>{
          if(res&&res.code==200){
              this.$notify({
              title: "操作成功",
                message: this.dataForm.menuId ? "修改成功" : "添加成功",
                type: "success"
              });
            this.visible = false;
            this.$emit("refreshDataList");
          }
        })
     
     
    }
  }
};
</script>

<style lang="scss">
.mod-menu {
  .menu-list__input,
  .icon-list__input {
    > .el-input__inner {
      cursor: pointer;
    }
  }
  &__icon-popover {
    width: 458px;
    overflow: hidden;
  }
  &__icon-inner {
    width: 478px;
    max-height: 258px;
    overflow-x: hidden;
    overflow-y: auto;
  }
  &__icon-list {
    width: 458px;
    padding: 0;
    margin: -8px 0 0 -8px;
    > .el-button {
      padding: 8px;
      margin: 8px 0 0 8px;
      > span {
        display: inline-block;
        vertical-align: middle;
        width: 18px;
        height: 18px;
        font-size: 18px;
      }
    }
  }
  .icon-list__tips {
    font-size: 18px;
    text-align: center;
    color: #e6a23c;
    cursor: pointer;
  }
}
</style>
