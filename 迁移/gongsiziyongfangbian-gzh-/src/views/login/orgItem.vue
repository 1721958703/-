
<template>
  <div class="org-wrap">
    <van-field
      style="background:#f4f5f7;border-radius:4px;"
      placeholder-style="color:#c3c3c3"
      v-model="orgName"
      clearable
      readonly
      maxlength='64'
      @click="focusSearch"
      @focus="focusSearch"
     
      @clear='clearOrg'
      placeholder="请选择学校"
      :border="false"
    >
     <!-- @blur='isSetOrg()' -->
      <van-image
        slot="left-icon"
        class="left-icon"
        width="15"
        height="15"
        fit="contain"
        :src="require('@/assets/images/school.png')"
      />
    </van-field>
    <!-- 搜索框 -->
    <div class="org-item-wrap"  v-if='visible'>
      <div class="item-wrap" >
        <div v-for='item in orgList' 
        :key='item.orgId' 
        @click="setOrg(item)" 
        :class="{'org-item-name':true,'active':item.orgId==orgId}">
        {{item.nodeName}}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
        orgName:'',
        orgId:'',
        visible:false,
    };
  },
  props:{
    orgList:{
      type:Array,
      default:()=>{
        return[
           // {  orgId:'1',  nodeName:'学校培训机构'  },
        ]
      }
    }
  },
  components: {},
  computed: {},
  mounted() {
   
  },
  methods: {
      //聚焦时
      focusSearch(){
        this.visible = true
      },
      //点击列表选中
      setOrg(item){
          this.orgId = item.orgId
          this.orgName = item.nodeName
          this.$emit('update:orgId', this.orgId)
          setTimeout(()=>{
            this.visible = false 
          },200)
      },
      clearOrg(){
        this.orgId = ''
        this.isSetOrg(true)
      },
      //失去焦点
      isSetOrg(hide = false){
          var orgId = ''
          this.orgList.forEach(item=>{
            if( this.orgName == item.nodeName){
                orgId = item.orgId
            }
          })
          this.orgId = orgId
          setTimeout(()=>{
               this.$emit('update:orgId', this.orgId)
               if(!this.orgId){
                    this.orgName =''
               }
                this.visible = hide 
          },200)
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