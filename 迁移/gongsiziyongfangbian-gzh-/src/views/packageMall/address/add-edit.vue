<template>
  <layout :title='title'>
    <div class='wrap'>
      <van-cell-group>
        <van-field
          v-model.trim="addInfo.revName"
          label="收货人"
          placeholder="请填写收货人姓名"
          :maxlength='30'
          show-word-limit
          :error='nameCheckFalse'
        />
        <van-field
          v-model.trim="addInfo.recTel"
          label="手机号码"
          placeholder="请填写收货人手机号"
          :error='telCheckFalse'
          :maxlength='11'
          type='tel'
        />
        <van-field
          v-model.trim="addInfo.recAddress"
          label="地址"
          autosize
          type="textarea"
          rows="2"
          :maxlength='50'
          show-word-limit
          placeholder="请填写详细地址"
          :error='addDetailCheckFalse'
        />
        <van-cell
          title="设置默认地址"
        >
          <van-switch
            v-model="addInfo.defaultFlag"
            active-color="#D31625"
            size="24px"
          />
        </van-cell>
      </van-cell-group>
      <van-button @click='save()'  block class='btn--reset mar-top' type="danger">
        保存
      </van-button>
   <!--   <van-button
        block
        v-if='!isAdd'
        @click='del()'
        class='btn&#45;&#45;reset' plain>
        删除
      </van-button>-->
    </div>
  </layout>
</template>

<script>
    import layout from '@/components/packageMall/layout'
    import {changeTitle} from '@/utils'
    import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
    export default {
        name: "add-edit",
        data(){
            return{
                addInfo:{
                    "addressId": '',  // 地址id
                    "revName": "",   // 收货人姓名
                    "recAddress":  "",  // 收货地址
                    "recTel": "",  // 收货电话
                    "defaultFlag": '',  // 默认地址： 0：是；1：否
                },
                len:0,
                //是否点击保存按钮
                saveBtnClick:false,
            }
        },
        components:{
            layout
        },
        computed:{
            isAdd(){
                return this.addInfo.addressId == ''
            },
            title(){
                return this.isAdd? '新建收货地址' :'修改收货地址'
            },

            nameCheckFalse(){
                return  this.addInfo.revName =='' && this.saveBtnClick
            },
            telCheckFalse(){
                var reg =/^1(3|4|5|6|7|8|9)\d{9}$/ig
                var tr = !reg.test(this.addInfo.recTel)
                return  tr && this.saveBtnClick
            },
            addDetailCheckFalse(){
                return  this.addInfo.recAddress =='' && this.saveBtnClick
            },

            saveBtnEnable(){
                return !this.nameCheckFalse && !this.telCheckFalse && !this.addDetailCheckFalse
            },
            //提交时  当前是否应该为默认
            setAddDefault(){
                if(this.isDefault){
                    return  true
                }
                if(this.isAdd && this.len == 0){
                    return true
                }
                if(!this.isAdd && this.len == 1){
                    return true
                }
                return  false
            },
            customerId(){
                return this.$store.state.user.userInfo.customerId
            },
            orgId(){
                return this.$store.state.user.userInfo.schoolId
            },
        },
        mounted() {
          this.init()
        },
        methods:{
          init(){
              this.addInfo.addressId=this.$route.query.addressId || ''
              this.addInfo.revName=this.$route.query.revName || ''
              this.addInfo.recTel=this.$route.query.recTel || ''
              this.addInfo.recAddress=this.$route.query.recAddress || ''
              this.addInfo.defaultFlag=this.$route.query.defaultFlag =='0'?true: false

              this.len=this.$route.query.len || 0
              changeTitle(this.title)

          },
            save(){
                this.saveBtnClick = true
                if(this.saveBtnEnable){
                    this.saveHandler()
                }else{
                    this.$toast('请正确填写信息')
                }
            },
            saveHandler(){
                const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...',
                    forbidClick:true
                });
                var addInfo = JSON.parse(JSON.stringify(this.addInfo))
                addInfo.defaultFlag = addInfo.defaultFlag ? "0" : "1"
                var data = {
                    orgId:this.orgId,
                    customerId:this.customerId,
                    operatorType:this.isAdd ? "0" : "1",
                    ...addInfo
                }
               /* if(this.isAdd){
                    delete data['adddressId']
                }*/
                this.rand = getUUID()
      var newParams = getEncryptData(data , this.rand)
                this.$API.address.save(newParams).then(data => {
                    toast.clear()
                    if (data && data.status == '200') {
                        this.$toast('保存成功')
                        setTimeout(()=>{
                            this.$router.go(-1)
                        },1000)
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            },
            del(){
                this.$dialog.confirm({
                    title: '提示',
                    message: '确定要删除吗？',
                }).then(() => {
                    // on confirm
                    this.delHandler()
                })
            },
            delHandler(){
                const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...'
                });
                var data = {
                    adddressId:this.addInfo.adddressId,
                    customerId:this.$store.state.user.userInfo.customerId
                }
                this.$API.address.del(data).then(data => {
                    toast.clear()
                    if (data && data.status == '200') {
                        this.$toast('删除成功')
                        this.$router.go(-1)
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            }
        }
    }
</script>

<style scoped>
.wrap{
  flex: 1;
}

.btn--reset {
  width: 75%;
  margin: 0 auto;
  height: 38px;
  line-height: 36px;
  max-width: 320px;
  margin-bottom: 10px;
}
.mar-top{
  margin-top: 20px;
}
</style>
