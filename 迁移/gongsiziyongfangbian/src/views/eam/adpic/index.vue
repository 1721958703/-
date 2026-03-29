<template>
  <div class="eamCoursestudy">
      <!-- 主页面 -->
    <div v-if="addOrUpdateIsShow">
        <titleBar></titleBar>  
        <!-- 顶部form表单 -->
        <el-form :model="formData" class="search-form--wrap" label-width="100px">
        <el-row>
            <el-col :span="8">
                <el-form-item label="学校名称：" prop="schoolId">
                    <el-select v-model="formData.schoolId" clearable placeholder="请选择学校名称">
                     <el-option
                    :label="item.name"
                    :value="item.value"
                    v-for="(item,index) in extIdNameArr"
                    :key="index"
                    ></el-option>
                    </el-select>
                </el-form-item>
            </el-col>
            <el-col :span="16">
                <el-form-item style="text-align:right;">
                <el-button plain type="primary" @click="queryAbout">查询</el-button>
            </el-form-item>
            </el-col>
        </el-row>
        <!-- button按钮区 -->
        </el-form>
        
        <!-- 表格组件 -->
        <div id="print">
            <el-table
            :data="tableData"
            border
            stripe
            v-loading="loading"
            >
            <el-table-column
                header-align="center"
                align="center"
                label="轮播图">
                 <template slot-scope="scope">
                    <img class="addListImg" :src="scope.row.adpicUrl" alt=""/>
                </template>
            </el-table-column>
      
            <el-table-column
                prop="adpicName"
                header-align="center"
                align="center"
                label="标题">
            </el-table-column>
            <el-table-column
                prop="remark"
                header-align="center"
                align="center"
                label="备注">
            </el-table-column>
            <el-table-column
                prop="number"
                header-align="center"
                align="center"
                label="序号">
            </el-table-column>
            <el-table-column
                prop="updateTime"
                header-align="center"
                align="center"
                label="更新时间">
            </el-table-column>
            <el-table-column
                prop="state"
                header-align="center"
                align="center"
                label="状态">
            </el-table-column>
            <el-table-column
                header-align="center"
                align="center"
                label="操作">
                <template slot-scope="scope">
                    <el-button type="primary" icon="el-icon-top" v-if="scope.row.number==1" disabled ></el-button>
                    <el-button type="primary" icon="el-icon-top" v-if="scope.row.number!=1" @click="move(scope.$index, scope.row,'left')"></el-button>
                    <el-button type="primary" icon="el-icon-bottom" v-if="scope.row.number==tableData.length" disabled></el-button>
                    <el-button type="primary" icon="el-icon-bottom" v-if="scope.row.number!=tableData.length" @click="move(scope.$index, scope.row,'right')"></el-button>
		            
				</template>
            </el-table-column>
             <el-table-column
                prop="schoolName"
                header-align="center"
                align="center"
                label="学校名称">
            </el-table-column>
            <el-table-column
            label="操作" align="center">
                <template slot-scope="scope">
                    <el-button type="text" size="small" @click="addNew(scope.row)">修改</el-button>
                    <el-button type="text" size="small" @click="deleteColumn(scope.row.classCode)">删除</el-button>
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
    <!-- <div><tinymce :maxHeight="400"></tinymce></div> -->
    <addOrUpdate ref="addOrUpdate" v-if="!addOrUpdateIsShow"></addOrUpdate>
  </div>
</template>
<script>
import addOrUpdate from "./addOrUpdate";
import { getDropDownList} from "@/api/eam/select";
export default {
    components: {
        addOrUpdate
    },
  data() {
    return {
      addOrUpdateIsShow:true,
      formData: {
        schoolId: ""
      },
      extIdNameArr:[],
      tableData: [
        {
          schoolName: "",
          state: "数学",
          number: "1",
          remark: "2020-10",
          updateTime: "2020-10",
          adpicName: "吉林大学",
          adpicUrl: "http://uploads.xuexila.com/allimg/1610/865-161022163028.jpg"
        },
        {
          schoolName: "",
          state: "数学",
          number: "2",
          remark: "2020-10",
          updateTime: "2020-10",
          adpicName: "吉林大学",
          adpicUrl: "http://uploads.xuexila.com/allimg/1610/865-161022163028.jpg"
        },
        {
          schoolName: "",
          state: "数学",
          number: "3",
          remark: "2020-10",
          updateTime: "2020-10",
          adpicName: "吉林大学",
          adpicUrl: "http://uploads.xuexila.com/allimg/1610/865-161022163028.jpg"
        },
        {
          schoolName: "",
          state: "数学",
          number: "4",
          remark: "2020-10",
          updateTime: "2020-10",
          adpicName: "吉林大学",
          adpicUrl: "http://uploads.xuexila.com/allimg/1610/865-161022163028.jpg"
        }
      ],
      loading:false,
      pageIndex: 1,
      pageSize: 10,
      total: 0
    };
  },
  activated (){
     this.addOrUpdateIsShow=true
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
        this.$nextTick(()=>{
            this.$refs.addOrUpdate.addOrUpdate(id)
        })
        // this.$router.push({name:'sam/course/addOrUpdate'})
    },
    //删除
    deleteColumn(id){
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
    //上移下移
    move(){

    }
  },
  
  created() {},
  mounted() {}
};
</script>
<style lang="scss" scoped>
.eamCoursestudy .addListImg{height: 50px;width: 100px;}
</style>