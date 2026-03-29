<template>
  <div class="scan-wrap">
      <div class="title-wrap">
	<div class="head-wrap">
	  <van-icon v-if="status=='0'" name="passed" size="46px" color="#3AD179" />
     <van-icon v-if="status=='1'" name="close" size="46px" color="#FE3E23" />
	</div>
	<div v-if='status=="0"' class="pay-fonts">
		付款成功
	</div>
	<div v-if='status=="1"' class="pay-fonts-error">
		付款失败
	</div>
	<div v-if='status=="1" && errMsg' class="pay-error-msg">
		失败原因：{{errMsg}}
	</div>

</div>
<div class="success-wrap">
	<div v-if='status=="0"'>
		<div class="money">
			<priceFormate :value='oriAmount' />
		</div>
		<div class="mer-name-wrap">
			收款方
		</div>
		<div class="mer-img">
			<van-image width="40" height="40" fit='cover' round use-loading-slot :src="merImg || merImgDefault">
				<van-loading slot="loading" type="spinner" size="20" />
			</van-image>
		</div>
		<div class="mer-name">
			{{merName}}
		</div>
	</div>
</div>

<div class="btn-wrap">
	<van-button @click="back" block round type="primary">完成</van-button>
</div>
  </div>
</template>

<script>
import priceFormate from '@/components/price-formate'
export default {
    data(){
        return{
            status:'', //0成功  1 失败
            merImg:'',
            oriAmount:'',//实付
            amount:'', //应付
            merName:'',
            errMsg:'',

            merImgDefault:require('@/assets/packageHome/mer-img.png')
        }
    },
    components:{priceFormate},
    mounted(){
        var options = this.$route.query
        this.status = options.status
        this.merImg = options.merImg ||''
        this.merName = options.merName||''
        this.errMsg = options.errMsg||''
        this.oriAmount = options.oriAmount||''
        this.amount = options.amount ||''
    },
    methods:{
          back(){
                this.$router.go(-1)
            },
    }
}
</script>

<style scoped>
.scan-wrap{
  background-color: #fff;
  min-height: 100%;
}

.pay-fonts{
  font-size:18px;
  color:rgba(58,209,121,1);
    text-align: center;
    margin-top: 8px;
}
.head-wrap{
  text-align: center;
  padding-top: 29px;
}
.money{
  text-align: center;
  font-size:37px;
  color:rgba(32,36,42,1);
  margin-top:25px;
}
.mer-name-wrap{
  font-size:14px;
  font-weight:400;
color:rgba(145,149,154,1);
text-align: center;
margin-top: 10px;
}
.mer-img{
  text-align: center;
  margin-top: 16px;
}
.mer-name{
  text-align: center;
  font-size:18px;
  font-weight:400;
  color:rgba(32,36,42,1);
  line-height:18px;
  margin-top: 14px;
}
.btn-wrap{
  box-sizing: border-box;
  padding: 0 22px;
}
.success-wrap{
  min-height: 260px;
}
.pay-fonts-error{
  text-align: center;
  color:rgba(254,62,35,1);
}
.pay-error-msg{
  font-size:14px;
font-weight:400;
color:rgba(145,149,154,1);
margin-top: 19px;
text-align: center;
}
</style>
