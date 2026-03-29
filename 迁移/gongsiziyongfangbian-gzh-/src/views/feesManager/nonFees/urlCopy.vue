
<template>
    <div >
      <input v-model="url" id='biao1' class="inp" type="text" />
      <van-cell-group title='请在手机浏览器中打开'>
      <van-field
        v-model="url"
        rows="1"
        autosize
        label=""
        
        readonly
        type="textarea"
        placeholder=""
        />
        </van-cell-group>
        <div class='btn'>
            <van-button v-if='isWexinBrowser' type="primary" round block @click="copy">复制</van-button>
            <van-button v-else type="primary" round block @click="openUrl">打开</van-button>
        </div>
    </div>
</template>

<script>
import {isWexin} from '@/utils/index'
export default {
  data(){
    return{
        url:'',
        isWexinBrowser:'', //是微信浏览器
    }
  },
  components: {},
  computed: {
    
  },
  mounted(){
      var url = this.$route.query.url||''
      this.url = decodeURIComponent(url)
      this.isWexinBrowser = isWexin()
  },
  methods:{
      copy(){
           var Url2=document.getElementById("biao1");
            Url2.select(); // 选择对象
            document.execCommand("Copy"); // 执行浏览器复制命令
             this.$toast('已复制')
      },
      openUrl(){
          window.location.href = this.url
      }
  },
};
</script>
<style scoped lang="less">
.btn{
    padding: 20px;
}
.inp{
    position: absolute;
    z-index: -1;
    opacity: 0;
    width: 220px;
    height: 220px;
}
.van-button__text{
  font-size: 18px;
}
</style>