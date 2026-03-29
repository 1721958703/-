<template>
  <div class="eamCoursechapter">
      <!-- 主页面 -->
    <div v-if="addOrUpdateIsShow">
        <titleBar></titleBar>  
        <!-- 顶部form表单 -->
        <el-form :model="formData" class="search-form--wrap" label-width="100px">
        <el-row>
            <el-col :span="8">
                <el-form-item label="机构：" prop="schoolId">
                    <el-select v-model="formData.schoolId" clearable placeholder="请选择机构">
                     <el-option
                    :label="item.name"
                    :value="item.value"
                    v-for="(item,index) in extIdNameArr"
                    :key="index"
                    ></el-option>
                    </el-select>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="资讯标题：" prop="title">
                    <el-input v-model="formData.title"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="开始日期：" prop="startTime">
                    <el-date-picker v-model="formData.startTime" type="date" placeholder="选择日期" format="yyyy-MM-dd"
        value-format="yyyy-MM-dd"> </el-date-picker>
                </el-form-item>
            </el-col>
            
        </el-row>
       
        <el-row>
            <el-col :span="8">
                <el-form-item label="结束日期：" prop="endTime">
                    <el-date-picker v-model="formData.endTime" type="date" placeholder="选择日期" format="yyyy-MM-dd"
        value-format="yyyy-MM-dd"> </el-date-picker>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="状态：" prop="state">
                    <el-select v-model="formData.state" clearable placeholder="请选择状态">
                     <el-option
                    :label="item.name"
                    :value="item.value"
                    v-for="(item,index) in stateArr"
                    :key="index"
                    ></el-option>
                    </el-select>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item style="text-align:right;">
                <el-button plain type="primary" @click="queryAbout">查询</el-button>
            </el-form-item>
            </el-col>
        </el-row>
        <!-- button按钮区 -->
        <el-row>
            <el-col :span="12">
                <el-form-item label-width="0">
                    <el-button plain type="primary" @click="addNew()">新增</el-button>
                    <el-button plain type="primary">发布</el-button>
                </el-form-item>
            </el-col>
            
        </el-row>
        </el-form>
        <!-- 表格组件 -->
        <div id="print">
            <el-table
             ref="multipleTable"
            :data="tableData"
            border
            :row-key="getRowKey"
            @selection-change="handleSelectionChange"
            v-loading="loading"
            >
            <el-table-column
            type="selection"
            :reserve-selection="true"
            align="center"
            width="55">
            </el-table-column>
            <el-table-column
                prop="schoolId"
                header-align="center"
                align="center"
                label="机构">
            </el-table-column>
            <el-table-column
                prop="title"
                header-align="center"
                align="center"
                label="公告标题">
            </el-table-column>
            <el-table-column
                prop="updateUser"
                header-align="center"
                align="center"
                label="发布人">
            </el-table-column>
            <el-table-column
                prop="updateTime"
                header-align="center"
                align="center"
                label="最后更新时间">
            </el-table-column>
            <el-table-column
                prop="state"
                header-align="center"
                align="center"
                label="状态">
            </el-table-column>
            <el-table-column
            label="操作" align="center">
                <template slot-scope="scope">
                    <el-button type="text" size="small" @click="addNew(scope.row)">修改</el-button>
                    <el-button type="text" size="small" @click="deleteColumn(scope.row)">删除</el-button>
                </template>
            </el-table-column>
            </el-table>
        </div>
        <!-- 分页 -->
         <el-pagination
            @size-change="sizeChangeHandle"
            @current-change="currentChangeHandle"
            :current-page.sync="pageIndex"
            :page-sizes="[10, 20, 50, 100]"
            :page-size="pageSize"
            :total="total"
            layout="total, sizes, prev, pager, next, jumper">
        </el-pagination>
    </div>
    <!-- 新增和修改 -->
    <addOrUpdate ref="addOrUpdate" v-if="!addOrUpdateIsShow"></addOrUpdate>
  </div>
</template>
<script>
import addOrUpdate from "./addOrUpdate";
import { getDropDownList,getConstantDownList} from "@/api/eam/select";
export default {
    components: {
        addOrUpdate
    },
  data() {
    return {
      addOrUpdateIsShow:true,
      formData: {
        schoolId: "",//学校名称
        title: "",
        startTime: "",
        endTime: "",
        state: ""
      },
       extIdNameArr:[],
        stateArr:[],
      tableData: [
        {
          title: "lala",
          state: "发布"
        },{
          title: "lala1",
          state: "发布"
        }
      ],
      multipleSelection:[],
      loading:false,
      pageIndex: 1,
      pageSize: 10,
      total: 0
    };
  },
  activated (){
     this.addOrUpdateIsShow=true
     this.$refs.multipleTable.clearSelection()
     this.extIdName()
   },
  computed: {},
  methods: {
    // 查询
    queryAbout() {
      console.log(this.formData);
    },
    //新增和修改
    addNew(id) {
        this.addOrUpdateIsShow=false
        this.$nextTick(() => {
            this.$refs.addOrUpdate.addOrUpdate(id)
        })
        // this.$router.push({name:'sam/course/addOrUpdate'})
        
    },
    //删除
    deleteColumn(id){
        console.log(id)
        this.$confirm('确定删除该条数据?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.$notify({
            message: '删除成功',
            type: 'success'
          });
        })
    },
    //获取下拉框
     extIdName() {
      //获取学校名称
      getDropDownList({"code":"eam_schools"}).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.extIdNameArr = data;
        }
      });
      //状态下拉
        getConstantDownList({"code":"enabled"}).then(res => {
            if (res && res.rsCode == "AAAAAAA") {
            let data = res.data;
            this.stateArr = data;
            }
        });
      
    },
    getRowKey(row){
        return row.title
    },
    handleSelectionChange(val) {
        this.multipleSelection = val;
        console.log(this.multipleSelection)
      },
    // 每页数
    sizeChangeHandle (val) {
        this.pageSize = val
        this.pageIndex = 1
    },
    // 当前页
    currentChangeHandle (val) {
        this.pageIndex = val
    },
  },
  
  created() {},
  mounted() {}
};
</script>
<style lang="scss" scoped>

</style>