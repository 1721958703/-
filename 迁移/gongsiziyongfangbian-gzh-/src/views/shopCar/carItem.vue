
<template>
    <div class="wrap">
      <div class="title-wrap">
	<div class="name-left">
		<van-checkbox size='20px' checked-color="#B52AF1" v-model="allChecked" >
			<div class="school-name">
				{{data.schoolName}}</div>
		</van-checkbox>
	</div>
	<div class="name-right">
		<van-image width="12" height="15" fit="contain" :src="require('@/assets/images/jiantou.png')" />
	</div>
</div>

<van-swipe-cell :right-width="70" v-for='item in data.children' :key='item.courseId'>
	<div class="main-wrap">
		<div class="check-wrap">
			<van-checkbox size='20px' checked-color="#B52AF1" v-model="item.checked"></van-checkbox>
		</div>
		<div class="course-wrap" @click='changeItem(item)'>
			<courseItem :data='item' />
		</div>
	</div>
	<div  @click="deleteItem(item)" class="del-wrap" slot="right">删除</div>
</van-swipe-cell>


    </div>
</template>

<script>
import courseItem from './courseItem'
export default {
  data(){
    return{
   
    }
  },
  props:{
	   data:{
      type:Object,
      default:()=>{return{}},
    },
  },
  components: {courseItem},
  computed: {
      allChecked:{
		  get(){
           var allIsChecked = true
			var list = this.data.children || []
			list.forEach(item=>{
				if(!item.checked){
					allIsChecked = false
				}
			})
            return allIsChecked
		  },
		  set(val){
			  console.log(111)
		    var list = this.data.children || []
			list.forEach(item=>{
				item.checked = val
			})
		  },
       
    }
  },
  mounted(){
    
  },
  methods:{
	  	changeItem(item){
			item.checked = !item.checked
		  },
		 deleteItem(e){
      var item = e
      this.$emit('delete', item)
    },
  },
};
</script>
<style scoped lang="less">
.title-wrap{
  box-sizing: border-box;
  height: 46px;
  line-height: 46px;
  position: relative;
  padding: 0 16px;
  display: flex;
  align-items: center;
}

.school-name{
  color: #20242A;
  font-size:17px;
font-family:PingFangSC-Medium,PingFang SC;
font-weight:500;
  display: inline-block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.name-left{
  flex: 1;
}
.name-right{
  position: relative;
  top: 2px;
  padding-left: 50px;
}
.main-wrap{
  display: flex;
  box-sizing: border-box;
  padding: 0 0 0 15px;
  align-items: center;
}
.check-wrap , .course-wrap{
  display: inline-block;
}
.check-wrap{
  padding-right: 8px;
}
.course-wrap{
  flex:1;
  padding-right: 15px;
}
.del-wrap{

  color: #fff;
  background: #E9352F;
  font-size: 12px;
  width: 68px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>