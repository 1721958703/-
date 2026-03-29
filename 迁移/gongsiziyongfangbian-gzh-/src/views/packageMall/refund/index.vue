<template>
      <div class='wrap'>
        <van-cell class='mar-reset' title="退款金额" value="内容" >
          <div class='val'>
            &yen; <priceFormate :value='money'></priceFormate>
          </div>
        </van-cell>
        <div class='radio-wrap'>
          <div class='title-fonts'>
            退款原因
          </div>
          <div class='radio-big'>
            <van-radio-group   v-model="type">
              <van-cell-group>
                <van-cell v-for='item in typeList'
                          :title="item.text"
                          :key='item.id'
                          clickable
                          @click="setCheckType(item)">
                  <van-radio
                    checked-color='#D31625'
                    slot="right-icon"
                    :name="item.id" />
                </van-cell>
              </van-cell-group>
            </van-radio-group>
          </div>
        </div>
        <van-field
          class='mar-reset'
          v-model.trim="des"
          rows="2"
          autosize
          required
          label="退款说明"
          type="textarea"
          maxlength="50"
          placeholder="请输入退款说明（50字以内）"
          show-word-limit
          ref='des'
          @click='resetInputIntoView("des")'

        />
        <van-button
          type='danger'
          block
          @click='cancelOrder()'
          :disabled='bntDisable'
          class='btn--reset'>申请退款</van-button>

        <passwdInput
          :visible.sync = 'visible'
          @inputComplete='refund'
        />
      </div>
</template>

<script>
    import layout from '@/components/packageMall/layout'
    import priceFormate from  '@/components/packageMall/price-formate'
    import passwdInput from '@/components/packageMall/passwd-input'
    import {hexMD5} from "@/utils/encode/MD5";
    import {SM3} from "@/utils/encode/SM3";
    import {resetDomIntoView,changeTitle} from '@/utils'
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
    export default {
        name: "index",
        data(){
            return{
                visible:false,
                payType:'1', // 支付渠道，1、联机账户；2、I类账户；3、Ⅱ/Ⅲ类账户
                orderId:'',
                orderCode:'',
                merchantId:'',
                money:'',
                //留言
                des:'',
                type:'',
                typeList:[
                    {
                        id:0,
                        text:'买错了/买多了/买漏了'
                    },
                    {
                        id:1,
                        text:'后悔不想买了'
                    },
                    {
                        id:2,
                        text:'未按时发货'
                    },
                    {
                        id:3,
                        text:'临时有事'
                    },
                    {
                        id:4,
                        text:'支付遇到问题'
                    },
                    {
                        id:5,
                        text:'地址/配送方式填写错误'
                    },
                    {
                        id:6,
                        text:'其他原因'
                    }
                ]
            }
        },
        components:{
            layout,priceFormate,passwdInput
        },
        computed:{
            bntDisable(){
                return this.type === '' || this.des == ''
            },
            customerId(){
                return this.$store.state.user.userInfo.customerId
            },
            orgId(){
                return this.$store.state.user.userInfo.schoolId
            },
        },
        mounted(){
            changeTitle('退款申请')
          this.init()
        },
        methods:{
            init(){
                this.orderId = this.$route.query.orderId||''
                this.orderCode = this.$route.query.orderCode||''
                this.money = this.$route.query.money||0
                this.merchantId = this.$route.query.merchantId||''
            },
            setCheckType(item){
                this.type = item.id
            },
            cancelOrder(){
               this.visible = true
            },
            refund(passwd){
                const toast = this.$toast.loading({
                    duration: 0,
                    loadingType: 'spinner',
                    message: '加载中...',
                    forbidClick:true,
                });
                var pwd = passwd
                var lowPwd =hexMD5(pwd); //密码加密
                var enPwd = lowPwd.toUpperCase()
                // var signData = "OPENID=" + openId + "&orderId=" + orderId + "&passWord=" + enPwd + "&payType=" + payType + "&key=" + signKey;
                // var sign = SM3(signData);
                var data = {
                    orgId: this.orgId,
                    customerId: this.customerId,
                    orderCode: this.orderCode,
                    merchantId:this.merchantId,
                    password: enPwd,  // 支付密码
                    payType: this.payType,
                    // sign: sign,   // 验签
                    reason: this.type,
                    note: this.des
                }
                this.rand = getUUID()
      var newParams = getEncryptData(data , this.rand)
                this.$API.refund.refund(newParams).then(data => {
                    toast.clear()
                    if (data && data.status == '200') {
                        this.$toast('已申请')
                        setTimeout(()=>{
                            this.goBack()
                        },1000)
                    } else {
                        this.$toast(data.message || '请求失败')
                    }
                })
            },
            resetInputIntoView(refNode){
                var node = this.$refs[refNode];
                var dom = node.$el
                resetDomIntoView(dom)
            },
            goBack(){
                this.$router.go(-1)
            }
        }
    }
</script>

<style scoped>
.wrap{
  height:100%;
}
.radio-wrap{
  background: #fff;
}
  .radio-big{
    box-sizing: border-box;
    padding-left: 20px;
  }
  .title-fonts{
    padding: 10px 16px;
    font-size: 14px;
    color: #323233;
  }
  .mar-reset{
    margin-top: 5px;
    margin-bottom: 5px;
  }
  .btn--reset{
    width: 75%;
    margin: 20px auto 0;
    max-width: 320px;
  }
</style>
