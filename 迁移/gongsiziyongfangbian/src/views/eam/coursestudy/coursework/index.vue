<template>
  <div class="eamCoursework">
      <!-- 主页面 -->
    <div v-if="addOrUpdateIsShow">
        <titleBar></titleBar>  
        <!-- 顶部form表单 -->
        <el-form :model="formData" class="search-form--wrap" label-width="100px">
        <el-row>
            <el-col :span="8">
                <el-form-item label="学校名称：" prop="schoolId">
                    <el-select v-model="formData.schoolId" clearable placeholder="请选择学校名称">
                    <el-option label="吉林大学" value="shanghai"></el-option>
                    <el-option label="北京大学" value="beijing"></el-option>
                    </el-select>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="课程名称：" prop="courseName">
                    <el-input v-model="formData.courseName"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="所属章节：" prop="courseChapterId">
                    <el-select v-model="formData.courseChapterId" clearable placeholder="请选择所属章节">
                    <el-option label="第一章" value="0"></el-option>
                    <el-option label="第二章" value="1"></el-option>
                    </el-select>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row>
           <el-col :span="8">
                <el-form-item label="课时名称：" prop="courseStudyName">
                    <el-input v-model="formData.courseStudyName"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="课时类型：" prop="courseStudyType">
                    <el-select v-model="formData.courseStudyType" clearable placeholder="请选择课时类型">
                    <el-option label="图文" value="0"></el-option>
                    <el-option label="视频" value="1"></el-option>
                    <el-option label="音频" value="1"></el-option>
                    </el-select>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="状态：" prop="state">
                    <el-select v-model="formData.state" clearable placeholder="请选择状态">
                    <el-option label="可用" value="0"></el-option>
                    <el-option label="不可用" value="1"></el-option>
                    </el-select>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="24">
                <el-form-item style="text-align:right;">
                <el-button plain type="primary" @click="queryAbout">查询</el-button>
            </el-form-item>
            </el-col>
        </el-row>
        <!-- button按钮区 -->
        </el-form>
        
        <!-- 表格组件 -->
        <el-table
        :data="tableData"
        border
        v-loading="loading"
        >
            <el-table-column
                prop="courseName"
                header-align="center"
                align="center"
                label="课程名称">
            </el-table-column>
            <el-table-column
                prop="chapterName"
                header-align="center"
                align="center"
                label="所属章节">
            </el-table-column>
            <el-table-column
                prop="courseStudyName"
                header-align="center"
                align="center"
                label="课时名称">
            </el-table-column>
            <el-table-column
                prop="courseStudyType"
                header-align="center"
                align="center"
                label="课时类型">
            </el-table-column>
            <el-table-column
                prop="updateTime"
                header-align="center"
                align="center"
                label="最后更新时间">
            </el-table-column>
            <el-table-column
                prop="schoolName"
                header-align="center"
                align="center"
                label="学校名称">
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
                    <el-button type="text" size="small" @click="courseWork(scope.row.classCode)">课时作业信息</el-button>
                </template>
            </el-table-column>
        </el-table>
        <!-- 分页 -->
         <el-pagination
            @size-change="sizeChangeHandle"
            @current-change="currentChangeHandle"
            :current-page.sync="pageIndex"
            :page-sizes="[5, 10, 15, 20]"
            :page-size="pageSize"
            :total="total"
            layout="total, sizes, prev, pager, next, jumper">
        </el-pagination>
        <!-- 是否显示课时作业信息 -->
        <div class="work" v-if="workShow">
            <div style="color:#664;font-size:14px;margin:10px 0;">课时作业信息[已选择：{{worknum}}题，总分：{{score}}分]</div>
            <el-table
            :data="workData"
            border
            @selection-change="handleSelectionChange"
            v-loading="workloading"
            >
                <el-table-column
                type="selection"
                align="center"
                width="55">
                </el-table-column>
                <el-table-column
                    prop="courseName"
                    header-align="center"
                    align="center"
                    label="课程名称">
                </el-table-column>
                <el-table-column
                    prop="workTopicType"
                    header-align="center"
                    align="center"
                    label="题目类型">
                </el-table-column>
                <el-table-column
                    prop="workTopicName"
                    header-align="center"
                    align="center"
                    label="题目名称">
                </el-table-column>
                <el-table-column
                    prop="chapterName"
                    header-align="center"
                    align="center"
                    label="所属章节">
                </el-table-column>
            </el-table>
            <!-- 分页 -->
            <el-pagination
                @size-change="worksizeChangeHandle"
                @current-change="workcurrentChangeHandle"
                :current-page.sync="workpageIndex"
                :page-sizes="[5, 10, 15, 20]"
                :page-size="workpageSize"
                :total="worktotal"
                layout="total, sizes, prev, pager, next, jumper">
            </el-pagination>
            <div class="btnBox">
                <el-button type="primary" @click="submitWork()">提交</el-button>
            </div>
        </div>
        
    </div>
   
  </div>
</template>
<script>
export default {
  data() {
    return {
      addOrUpdateIsShow:true,
      formData: {
        schoolId: "",//学校名称
        courseName: "",
        courseChapterId: "",
        courseStudyName: "",
        courseStudyType: "",
        state: ""
      },
      tableData: [
        {
          courseName: "",
          courseStudyName: "数学",
          courseStudyType: "图文",
          updateTime: "2020-10",
          schoolName: "吉林大学",
          state: ""
        }
      ],
      workData:[],
      worknum:2,
      score:50,
      workShow:false,
      loading:false,
      workloading:false,
      pageIndex: 1,
      pageSize: 5,
      total: 0,
      workpageIndex: 1,
      workpageSize: 5,
      worktotal: 0
    };
  },
  activated (){
     this.addOrUpdateIsShow=true
     this.workShow=false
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
    //课时作业信息
    courseWork(id){
       this.workShow=true
    },
    submitWork(){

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
    // 每页数
    worksizeChangeHandle (val) {
        this.workpageSize = val
        this.workpageIndex = 1
    },
    // 当前页
    workcurrentChangeHandle (val) {
        this.workpageIndex = val
    },
  },
  
  created() {},
  mounted() {}
};
</script>
<style lang="scss" scoped>
.eamCoursework .btnBox{
  margin: 20px auto;
  float: right;
}
</style>