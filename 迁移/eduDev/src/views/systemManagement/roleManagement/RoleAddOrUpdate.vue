<template>
    <el-dialog
            :title="!id ? '新增' : '修改'"
            :close-on-click-modal="false"
            :visible.sync="visible">
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="角色名称" prop="roleName">
                <el-input v-model="dataForm.roleName" placeholder="角色名称"></el-input>
            </el-form-item>
            <!-- <el-form-item label="备注" prop="remark">
                <el-input v-model="dataForm.remark" placeholder="备注"></el-input>
            </el-form-item> -->
            <el-form-item size="mini" label="授权" prop="menuIds">
                <el-tree v-if="treeFlag" :data="OrgTreeList" :props="menuListTreeProps" show-checkbox node-key="menuId" ref="menuListTree2" :highlight-current="true" :expand-on-click-node="true" :default-checked-keys="arrData" :default-expanded-keys="defaultArr">
                </el-tree>
            </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
      <el-button @click="cancel">取消</el-button>
      <el-button :loading="ding" type="primary" @click="dataFormSubmit()">确定</el-button>
    </span>
    </el-dialog>
</template>

<script>
    import {getMenuList,roleAdd,assign,RoleMenuList} from '@/api/systemManagement/role.js'
    import { treeDataTranslate } from '@/utils'
    import {ruleAlphanumerics} from '@/utils/validate.js'
    export default {
        data () {
            return {
                treeFlag:true,
                ding:false,
                id: false,
                visible: false,
                menuListClone:[],
                OrgTreeList:[],//terr数据
                arrData:[],//terr数据默认选中
                defaultArr:[1],//terr数据默认展开
                menuListTreeProps: { label: "functionName", children: "children" },
                dataForm: {
                    roleName: '',
                    menuIds:""
                },
                dataRule: {
                    roleName: [
                        { required: true, message: '角色名称不能为空', trigger: 'blur' },
                        {validator:ruleAlphanumerics, trigger: 'blur'}
                    ],
                    menuIds: [
                        { required: true, message: "请选择用户权限", trigger: "blur" }
                    ]
                },
            }
        },
        mounted(){
            
        },
        methods: {
            // 表单提交
            init(data){
                this.treeFlag=false
                if(data){
                    this.id=true
                    this.dataForm={...data}
                    RoleMenuList({roleId:data.roleId}).then(res=>{
                        if(res&&res.code==200){
                            this.arrData=res.data
                            setTimeout(()=>{
                                this.treeFlag=true
                            },500)
                        }
                    })
                }else{
                    this.arrData=[]
                    setTimeout(()=>{
                        this.treeFlag=true
                    },500)
                    this.id=false
                }
                this.visible = true
                if(!this.OrgTreeList.length){
                    getMenuList().then(res=>{
                        if(res && res.code == "200"){
                            var menu = res.data || [];
                            menu.sort((a, b) => {
                            return a.functionIndex*1 - b.functionIndex*1;
                            });
                            this.OrgTreeList = treeDataTranslate(menu, "menuId", "functionParent");
                        }
                    })
                }
            },
            dataFormSubmit () {
                 // 获取权限id
                this.dataForm.menuIds = this.$refs.menuListTree2
                .getCheckedKeys()
                // .concat(this.$refs.menuListTree2.getHalfCheckedKeys())
                .join(",");
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.ding=true
                        let parmas={
                            ...this.dataForm,
                            id:this.dataForm.roleId
                        }
                        if(!this.id){
                            roleAdd(parmas).then(res=>{
                                if(res&&res.code==200){
                                    this.visible = false
                                    this.$message({
                                        message: '操作成功',
                                        type: 'success',
                                        // duration: 1500,
                                        onClose: () => {
                                            this.$emit('refreshDataList')
                                        }
                                    })
                                }
                                this.ding=false
                            })
                        }else{
                            assign(parmas).then(res=>{
                                if(res&&res.code==200){
                                    this.visible = false
                                    this.$message({
                                        message: '操作成功',
                                        type: 'success',
                                        // duration: 1500,
                                        onClose: () => {
                                            this.$emit('refreshDataList')
                                        }
                                    })
                                }
                                this.ding=false
                            })
                        }
                   
                       
                    }
                })
            },
            cancel(){
                this.visible=false
                this.ding=false
                for (const key in this.dataForm) {
                    this.dataForm[key]=""
                }
            }
        }
    }
</script>
<style lang="scss" scoped>
   .el-form-item{
       margin-bottom: 15px !important;
    }
</style>


