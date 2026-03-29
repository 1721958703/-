<template>
	
<div class="box" @click="goGradeDetail">
  <div class="oneLine">
    <span class="grade">{{item.className}}</span>
    <span class="gradeName">{{item.classTypeValue}}</span>
  </div>
  <div class="twoLine">
    <span class="date">有效期至 {{item.classExpiryTime}}</span>
    <span class="gradeNum">包含{{item.classCourseNumer}}门课程</span>
  </div>
  <div class="threeLine">

    <div class="imgBox">
     <div v-for='srcitem in item.teacherList' :key='srcitem.teacherId' style="dispaly:inline-block;float:left;">
     <van-image v-if="srcitem.sex==0" fit="cover" width="30" height="30" class="img" :src="srcitem.teacherImage||defaultManImg" @click="goTeacherDetail(srcitem.teacherName,srcitem.teacherId)">
        <template v-slot:loading>
        <van-loading type="spinner" size="20" />
    </template>
    </van-image>
    <van-image v-else fit="cover" width="30" height="30" class="img" :src="srcitem.teacherImage||defaultWomanImg"  @click="goTeacherDetail(srcitem.teacherName,srcitem.teacherId)">
        <template v-slot:loading>
        <van-loading type="spinner" size="20" />
    </template>
    </van-image>
      
      </div>
    </div>
    <priceFormate class="price" :value="item.classCoursePrice"></priceFormate>
    
  </div>
</div>

</template>
<script>
import priceFormate from '@/components/price-formate'
export default {

    data(){
        return{
             defaultWomanImg:require('@/assets/images/teacherWoman.png'),
            defaultManImg:require('@/assets/images/teacherMan.png')
        }
    },
    props:{
      item:{
      type:Object,
      default:()=>{return {}}
    }
  },
    components: {
     
  },
  computed: {},
  mounted(){},
  methods:{
    goGradeDetail(){
        this.$router.push({
            name:"gradeDetail",
        　　query:{
            classId: this.item.classId,
            schoolId:this.item.schoolId
        }
        }) 
       
        },
    goTeacherDetail(teacherName,teacherId){
        this.$router.push({
            name:"teacherDetail",
        　　query:{
            teacherName: teacherName,
            teacherId:teacherId,
            schoolId:this.item.schoolId
        }
        }) 
        
     }
    
  }
}
</script>
<style scoped lang="less">
.box{
  min-height: 60px;
  background-color: #fff;
  display: flex;
  padding: 10px 12px 8px;
  display: block;
}

.oneLine{
  width: 100%;
  min-height: 20px;
  line-height: 20px;
  display: flex;
  font-size: 14px;
  
}
.oneLine .grade{
  border-radius:3px;
  padding: 4px 8px;
  margin-right: 13px;
  color: #488FFF;
  background:rgba(72,143,255,0.2);
  font-size: 12px;
  line-height: 12px;
  height: 12px;
}
.oneLine .gradeName{
  flex:1;
  color: #222222;
  font-size:15px;
   word-break: break-all;
}
.twoLine{
  width: 100%;
  display: block;
  height: 12px;
  line-height: 12px;
  display: flex;
  font-size: 12px;
  color: #91959A;
  margin:10px 0;
}
.twoLine .gradeNum{
  flex:1;
  margin-left: 20px;
}
.threeLine{
  min-height: 30px;
  display: flex;
}
.threeLine .imgBox{
  flex: 1;
}
.threeLine .img{
  height: 30px;
  width: 30px;
  border-radius: 50%;
  margin:5px 12px 0 0;
  overflow: hidden;
  display: inline-block;
}
 .threeLine .price{
  color: #FE3E23;
  font-size: 16px;
  line-height:40px;
  font-weight: 500;
}
</style>