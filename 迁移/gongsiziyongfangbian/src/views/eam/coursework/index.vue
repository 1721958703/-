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
                    <el-select v-model="formData.schoolId" clearable placeholder="请选择学校名称" @change="changeSchoolId">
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
                <el-form-item label="课程名称：" prop="courseId">
                     <el-select v-model="formData.courseId" clearable placeholder="请选择课程名称" @change="changeCourse">
                    <el-option
                    :label="item.name"
                    :value="item.value"
                    v-for="(item,index) in courseIdArr"
                    :key="index"
                    ></el-option>
                    </el-select>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="所属章节：" prop="courseChapterId">
                    <el-select v-model="formData.courseChapterId" clearable placeholder="请选择所属章节">
                    <el-option
                    :label="item.name"
                    :value="item.value"
                    v-for="(item,index) in courseChapterIdArr"
                    :key="index"
                    ></el-option>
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
                    <el-option
                    :label="item.name"
                    :value="item.value"
                    v-for="(item,index) in courseStudyTypeArr"
                    :key="index"
                    ></el-option>
                    </el-select>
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
        stripe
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
            ref="multipleTable"
            :row-key="getRowKey"
            :data="workData"
            border
            @selection-change="handleSelectionChange"
            v-loading="workloading"
            >
                <el-table-column
                type="selection"
                align="center"
                :reserve-selection="true"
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
import { getDropDownList,getConstantDownList } from "@/api/eam/select";
export default {
  data() {
    return {
      addOrUpdateIsShow:true,
      formData: {
        schoolId: "",//学校名称
        courseId: "",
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
      workData:[{
          courseName:12,
          id:1
      },
      {
          courseName:15,
          id:3
      },
      {
          courseName:15,
          id:2
      }],
      idArr:[15],
      extIdNameArr:[],
      stateArr:[],
      courseIdArr:[],
      multipleSelection:[],
      courseChapterIdArr:[],
      courseStudyTypeArr:[],
      worknum:0,
      score:0,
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
     this.extIdName()
     this.queryAbout()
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
      this.$nextTick(()=>{
        this.workData.forEach(row => {
            console.log(this.idArr.indexOf(row.courseName))
            if(this.idArr.indexOf(row.courseName) >= 0){
                this.$refs.multipleTable.toggleRowSelection(row,true);
            }
        })
        })

    },
    submitWork(){

    },
    //学校名称切换
      changeSchoolId(){
         //课程名称
        getDropDownList({"code":"eam_course","id1":this.formData.schoolId}).then(res => {
          if (res && res.rsCode == "AAAAAAA") {
            let data = res.data;
            this.courseIdArr = data;
          }
        });
      },
      //课程名称切换获取所属章节
      changeCourse(){
          //所属章节
        getDropDownList({"code":"eam_course_chapter","id1":this.formData.schoolId,"id2":this.formData.courseId}).then(res => {
          if (res && res.rsCode == "AAAAAAA") {
            let data = res.data;
            this.courseChapterIdArr = data;
          }
        });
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
       //课时类型下拉
      getConstantDownList({"code":"courselessontype"}).then(res => {
        if (res && res.rsCode == "AAAAAAA") {
          let data = res.data;
          this.courseStudyTypeArr = data;
        }
      });
       
    },
    handleSelectionChange(val) {
        this.multipleSelection = val;
        console.log(this.multipleSelection)
        var courseIdsArr=[]
        for(let i in this.multipleSelection){
             courseIdsArr.push(this.multipleSelection[i].courseName)
        }
        if(courseIdsArr.length==0){
            this.score=0
            this.worknum=0
        }else{
            this.score = courseIdsArr.reduce((total, num) => { return total + num })
            this.worknum=this.multipleSelection.length
        }
       
        
      },
     getRowKey(row){
        return row.courseId
    },
    // 每页数
    sizeChangeHandle (val) {
        this.pageSize = val
        this.pageIndex = 1
        this.queryAbout()
    },
    // 当前页
    currentChangeHandle (val) {
        this.pageIndex = val
        this.queryAbout()
    },
    // 每页数
    worksizeChangeHandle (val) {
        this.workpageSize = val
        this.workpageIndex = 1
        this.courseWork()
    },
    // 当前页
    workcurrentChangeHandle (val) {
        this.workpageIndex = val
        this.courseWork()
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