<template>
      <passwdInput
        :visible = 'visible'
        @inputComplete='orderPay'
        @inputCancel='pwdCancel'
      />
</template>

<script>
    import passwdInput from '../passwd-input'
    import {SM3} from "@/utils/encode/SM3";
    import {SM4Encode} from "@/utils/encode/SM4";
    import {hexMD5} from "@/utils/encode/MD5";
    import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
    export default {
        data(){
            return{
              show:true,
                payType:1
            }
        },
        computed:{
            orgId(){
                return this.$store.state.user.userInfo.schoolId
            },
            customerId(){
                return this.$store.state.user.userInfo.customerId
            },
            customerCode(){
                return this.$store.state.user.userInfo.customerNo
            },

        },
        props:{
            orderId:{
                default: ''
            },
            visible:{
                type:Boolean,
                default:false
            }
        },

        components:{
            passwdInput
        },
        methods:{
            orderPay(passwd){
                this.$emit('update:visible',false)
                var pwd = passwd
                 var lowPwd =hexMD5(pwd); //密码加密  //西飞
                 var enPwd = lowPwd.toUpperCase()  //西飞
              //  var enPwd = btoa(pwd)  //女子学院  不可对中文
                var params = {
                    orgId:this.orgId,
                    customerId:this.customerId,
                    customerCode:this.customerCode,
                    orderId: this.orderId,
                    password: enPwd,
                    payType: this.payType,
                    payChannel:'1',  //1校园卡 2云缴费
                }
                this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
                const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...',
                    forbidClick:true
                });
                this.$API.orderfill.orderPay(newParams).then(data => {
                    toast.clear()
                    if (data && data.status == '200') {
                        this.$emit('paySuccess',data.orderId||'')
                    } else {
                        this.$toast(data.message || '请求失败')
                        this.$emit('payError',data.status)
                    }
                })

            },
            //取消支付
            pwdCancel(){
                this.$emit('update:visible',false)
                this.$emit('inputCancel')
            },
        }
    }
</script>

<style scoped>

</style>
