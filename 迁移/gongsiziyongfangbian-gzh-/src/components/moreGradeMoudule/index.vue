<template>
	<div class="gradeDetail" @click="goGradeDetail"> 
    <div class="oneLine" >
        <span class="grade" style="background-color:#478FFF">{{item.className}}</span>
        <span class="gradeName">{{item.classTypeValue}}</span>
    </div>
    <div class="twoLine">
        <span class="date">有效期至 {{item.classExpiryTime}}</span>
    
    </div>
    <div class="imgBox" v-for='srcitem in item.teacherList' :key='srcitem.teacherId' @click="goTeacherDetail(srcitem.teacherName,srcitem.teacherId)">
        <van-image v-if="srcitem.sex==0" fit="cover" width="30" height="30" class="img" :src="srcitem.teacherImage||defaultManImg">
            <template v-slot:loading>
            <van-loading type="spinner" size="20" />
        </template>
        </van-image>
        <van-image v-else fit="cover" width="30" height="30" class="img" :src="srcitem.teacherImage||defaultWomanImg">
            <template v-slot:loading>
            <van-loading type="spinner" size="20" />
        </template>
        </van-image>
        
        <span class="teacherName">{{srcitem.teacherName}}</span>
        </div>
        <div class="threeLine">
            <span class="gradeNum">包含{{item.classCourseNumer}}门课程</span>
            <priceFormate class="price" :value="item.classCoursePrice"></priceFormate>
        </div>
    </div>
</template>
<script>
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
.gradeDetail{
  background-color: #fff;
  border-radius:3px;
  margin:12px 16px 0 16px;
  min-height: 115px;
  padding: 14px 12px 0;
}
.gradeDetail .oneLine{
  width: 100%;
  min-height: 20px;
  line-height: 20px;
  display: flex;
}
.gradeDetail .oneLine .grade{
  border-radius: 3px;
  padding: 0 8px;
  margin-right: 12px; 
  color: #fff;
  font-size:12px;
}
.gradeDetail .oneLine .gradeName{
  flex:1;
  color: #20242A;
  font-size:17px;
  font-weight:500;
   word-break: break-all;
}
.gradeDetail .twoLine{
  width: 100%;
  display: block;
  line-height: 14px;
  font-size: 14px;
  color: #91959A;
  margin:12px 0 14px;
 
}
.gradeDetail .imgBox{
  height: 30px;
  display: inline-block;
  margin-bottom: 10px;
}
.gradeDetail .teacherName{
  font-size: 12px;
  color: #20242A;
  float: left;
  line-height: 30px;
}
.gradeDetail .img{
  height: 30px;
  width: 30px;
  border-radius: 50%;
  margin:0 5px;
  float: left;
}
.gradeDetail .threeLine{
  padding:0 4px;
  height: 44px;
  border-top:1px solid #E1E1E1;
  display: flex;
}
.gradeDetail .threeLine .gradeNum{
  flex:1;
  line-height: 20px;
  font-size: 12px;
  color: #91959A;
  line-height: 44px;
}
.gradeDetail .threeLine .price{
  color: #FE3E23;
  font-size:17px;
  line-height:44px;
  font-weight: 500;
}
</style>