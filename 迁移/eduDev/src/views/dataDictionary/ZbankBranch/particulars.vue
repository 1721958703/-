<template>
    <div class="MultipartFile">
        <titleBar title="导入数据"></titleBar>
        <el-form ref="form" :model="sizeForm">
            <el-row>
                <el-col :span="24">
                    <!-- style="text-align:right" -->
                    <div>
                        <el-form-item>
                            <el-button plain type="primary" @click="download(true)">下载齐鲁网点模板</el-button>
                            <el-button plain type="primary" @click="download(false)">下载徽商网点模板</el-button>
                            <el-upload
                                action="string"
                                ref="upload"
                                :auto-upload="true"
                                :show-file-list="false"
                                accept=".xls, .xlsx"
                                :http-request="uploadFile"
                                :on-change="fileChange"
                                style="display:inline-block;margin:0 0 0 10px;"
                            >
                                <el-button plain type="primary" size="small">导入齐鲁网点</el-button>
                            </el-upload>
                            <el-upload
                                action="string"
                                ref="upload"
                                :auto-upload="true"
                                :show-file-list="false"
                                accept=".xls, .xlsx"
                                :http-request="uploadFile1"
                                :on-change="fileChange"
                                style="display:inline-block;margin:0 10px;"
                            >
                                <el-button plain type="primary" size="small">导入徽商网点</el-button>
                            </el-upload>
                            <el-button :loading="ding" :disabled="!condition" plain type="primary" @click="submit">提交</el-button>
                            <el-button plain type="primary" @click="upper">返回</el-button>
                        </el-form-item>
                    </div>
                </el-col>
            </el-row>
        </el-form>
        <el-row>
            <el-col :span="24">
                <el-table v-if="upload" v-loading="loading" max-height="400" :data="tableData" border style="width: 100%">
                    <el-table-column prop="leagueCode" label="联盟机构号" header-align="center" align="center">
                    </el-table-column>
                    <el-table-column prop="branchCode" label="机构号" header-align="center" align="center">
                    </el-table-column>
                    <el-table-column prop="branchName" label="机构名称" header-align="center" align="center" show-overflow-tooltip>
                    </el-table-column>
                    <el-table-column prop="branchContacts" label="联系人" header-align="center" align="center">
                    </el-table-column>
                    <el-table-column prop="branchContactsTelephone" label="固定电话" header-align="center" align="center">
                    </el-table-column>
                    <el-table-column prop="branchContactsPhone" label="支行联系人手机" header-align="center" align="center">
                    </el-table-column>
                    <el-table-column prop="branchAddress" show-overflow-tooltip label="营业地址" header-align="center" align="center">
                    </el-table-column>
                    <el-table-column prop="areaName" label="省市区" header-align="center" align="center">
                    </el-table-column>
                    <el-table-column v-if="!condition" prop="errorMsg" label="错误信息" header-align="center" align="center">
                    </el-table-column>
                </el-table>
                <el-table v-if="!upload" v-loading="loading" max-height="400" :data="tableData" border style="width: 100%">
                    <el-table-column prop="branchName" label="支行名称" header-align="center" align="center">
                    </el-table-column>
                    <el-table-column prop="branchAddress" label="支行地址" header-align="center" align="center">
                    </el-table-column>
                    <el-table-column prop="bankSubName" label="关联分行名称" header-align="center" align="center" show-overflow-tooltip>
                    </el-table-column>
                    <el-table-column prop="branchContacts" label="联系人" header-align="center" align="center">
                    </el-table-column>
                    <el-table-column prop="branchContactsTelephone" label="固定电话" header-align="center" align="center">
                    </el-table-column>
                    <el-table-column prop="branchContactsPhone" label="支行联系人手机" header-align="center" align="center">
                    </el-table-column>
                    <el-table-column v-if="!condition" prop="errorMsg" label="错误信息" header-align="center" align="center">
                    </el-table-column>
                </el-table>
            </el-col>
        </el-row>
        <!-- <el-row>
            <el-col :span="24" class="col_pagination">
                <el-pagination class="el_pagination" @size-change="handleSizeChange" @current-change="handleCurrentChange" :current-page="currentPage" :page-sizes="[10, 20, 50, 100]" :page-size="sizeChange" layout="total, sizes, prev, pager, next, jumper" :total="total">
                </el-pagination>
            </el-col>
        </el-row> -->
    </div>
</template>

<script>
    import {importBranchInfoExcel,downLoadExcel,downLoadHSExcel,insertBranchInfoExcel,insertHsBranchInfoExcel,importHSBranchInfoExcel} from '@/api/dataDictionary/bankBranch.js'
    export default {
        data() {
            return {
                upload:true,
                ding:false,
                condition:false,
                loading:false,
                tableData:[],
                sizeForm:{}
            }
        },
        methods:{
            // 下载模板
            download(flag) {
                let downLoad = flag?downLoadExcel:downLoadHSExcel
                downLoad()
            },
            submit() {
                this.ding=true
                let params={"list":this.tableData}
                let insertBranch = this.upload?insertBranchInfoExcel:insertHsBranchInfoExcel
                insertBranch(params).then(res=>{
                    this.ding=false
                    if(res.code==200){
                        this.tableData=[]
                        this.$notify({
                            title: "操作成功",
                            message: "",
                            type: "success"
                        });
                    }
                })
            },
            uploadFile(file, fileList) {
                this.upload=true
                this.loading=true
                var formData = new FormData();
                formData.append("file", file.file);
                importBranchInfoExcel(formData).then(res => {
                    this.loading=false
                    this.tableData=[]
                    if (res && res.code == "200") {
                        this.tableData=res.data.list
                        this.condition=res.data.pass
                        this.$notify({
                            title: "操作成功",
                            message: "",
                            type: "success"
                        });
                    }
                });
            },
            uploadFile1(file, fileList) {
                this.upload=false
                this.loading=true
                var formData = new FormData();
                formData.append("file", file.file);
                importHSBranchInfoExcel(formData).then(res => {
                    this.loading=false
                    this.tableData=[]
                    if (res && res.code == "200") {
                        this.tableData=res.data.list
                        this.condition=res.data.pass
                        this.$notify({
                            title: "操作成功",
                            message: "",
                            type: "success"
                        });
                    }
                });
            },
            fileChange(file, fileList) {
                this.file = fileList;
            },
            // 返回
            upper() {
                this.$parent.flag = true;
                this.$parent.ParticularsFlig = false;
            }
        }
    }
</script>

<style lang="scss" scoped>
.MultipartFile{
    width: 100%;
    height: 100%;
}
</style>