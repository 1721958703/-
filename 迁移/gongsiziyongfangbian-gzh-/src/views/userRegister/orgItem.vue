
<template>
  <div class="org-wrap">
    <van-field
      style="background:#f4f5f7;border-radius:4px;"
      placeholder-style="color:#c3c3c3"
      v-model="orgName"
      clearable
      maxlength='64'
      @blur='checkOrgId'
      @clear='checkOrgId'
      placeholder="请输入学校名称"
      :border="false"
    >
      <van-image
        slot="left-icon"
        class="left-icon"
        width="15"
        height="15"
        fit="contain"
        :src="require('@/assets/images/name.png')"
      />
    </van-field>
    <!-- 搜索框 -->
    <div class="org-item-wrap"  v-if='false'>
      <div class="item-wrap" v-if='!loading && orgList.length>0 '>
        <div v-for='item in orgList' 
        :key='item.id' 
        @click="setOrg(item)" 
        :class="{'org-item-name':true,'active':item.orgId==orgId}">
        {{item.schoolName}}
        </div>
      </div>
      <div class="item-wrap" v-else>
          <loading  :loading ='loading' :finished='orgList.length == 0'/>
      </div>
    </div>
  </div>
</template>

<script>
import {later} from '@/utils/index'
import {getSchoolList} from '@/API/login'
export default {
  data() {
    return {
        orgName:'',
        orgId:'',
        orgList:[
            // {  orgId:'1',  schoolName:'学校培训机构'  },

        ],
        loading:false,
        visible:false,

        laterHand:'',

    };
  },
  components: {},
  computed: {},
  mounted() {
      this.laterHand = later(()=>{
          this.searchOrg()
      },1000)
      this.searchOrg() //ren 修改学校获取
  },
  methods: {
      searchOrg(){
          this.loading = true
          this.visible = true
          var params = {
              schoolName :''// this.orgName  
          }
          getSchoolList(params).then(data=>{
              this.loading = false
              if(data&&data.rsCode=='AAAAAAA'){
                  this.orgList = data.data.list||[]
              }else{
                  this.$toast(data.rsMsg||'请求失败');
                   this.orgList = []
              }  
          })
      },
       //输入时时
      inputSearch(){
          this.orgId = ''
          var orgName = this.orgName
          this.laterHand()
      },
      //聚焦时
      focusSearch(){
          this.laterHand()
      },
      //点击列表选中
      setOrg(item){
          this.orgId = item.orgId
          this.orgName = item.schoolName
          this.$emit('update:orgId', this.orgId)
      },
      //失去焦点
      isSetOrg(){
          setTimeout(()=>{
               if(!this.orgId){
                    this.$emit('update:orgId','')
                    this.orgName =''
              }
                this.visible = false
          },200)
      },
      //修改失去焦点 
      checkOrgId(){
          var orgId = ''
          this.orgList.forEach(item=>{
            if( this.orgName == item.schoolName){
                orgId = item.orgId
            }
          })
         if(!orgId){
             this.$toast('请输入正确学校名称')
         }
         this.orgId = orgId
         this.$emit('update:orgId',orgId)
      },
  }
};
</script>
<style scoped lang="less">
.org-wrap{
  position: relative;
}
.org-item-wrap{
  position: absolute;
  left: 0;
  top: 45px;
  z-index: 9;
  width: 100%;
  padding-left: 50px;
  box-sizing: border-box;
  
}

.item-wrap {
  background: #fff;
  padding: 10px 15px;
  border-radius: 6px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  max-height: 300px;
  overflow: hidden;
  overflow-y: auto;
}
.org-item-name {
  font-size: 16px;
  color: #666;
  height: 28px;
  line-height: 28px;
}

.left-icon{
  width:15px;
  height: 15px;
  margin-right: 30px;

}
.active{
    color: #8c10c1;
}
</style>