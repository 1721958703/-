<template>
<div class="wrap">
<div class="box">
  <div class="weekBox">
    <div class="thisWeek" @click="toggleWeekSelect">第{{weekToChi}}周</div>
    <div :class="['otherWeek',isMinWeek? 'disabled':'']" @click="currentWeekSub">上一周</div>
    <div :class="['otherWeek', isMaxWeek ? 'disabled' : '']" @click="currentWeekAdd">下一周</div>
  </div>
  <div class="tabBox">
    <div class="month"><!-- May -->{{mounthEn}}</div>
    <div class="date" v-for="(item,index) in weekArr" :key="index" v-if="currentWeek == index+1"> 
      <div :class="['tab',(list.fullYear < startTime || list.fullYear > endTime)? 'disabled' :'', currentDate==list.fullYear?'tabColor':'']" v-for="list in item" :key="list.fullYear" @click="checkCurrentDate(list)">
        <div class="text">{{list.weekDayEn}} <!-- Mon --></div>
        <div class="text">{{list.day}} <!-- 13 --></div>
      </div>
    </div>
  </div>
  <div class="top">
    <span class="week"><!-- 星期二 -->{{currentDateFull.week}}</span>
    <span class="date"> <!-- 2020-05-12 --> {{currentDateFull.fullYear}}</span>
  </div>
  <timeTableModule v-for="(item,index) in tableList" :last="tableList.length-1==index?'':'1'" :key="index" :item="item"/>
</div>


<!-- 周下拉选择 -->
<van-popup
  v-model="weekVisible"
  position="bottom"
  :style="{height: '50%'}"
>
  <van-picker  
    show-toolbar 
    :default-index='currentWeek - 1'
    @cancel="toggleWeekSelect"  
    :columns="workSelectList" 
    :visible-item-count='6' 
    @confirm ='changeWeekByPicker'
    />
</van-popup>
</div>
</template>
<script>
import {getNextDate, NumToChinese} from '@/utils/index'
import {getTermInfo,courseSchedule}  from '@/API/home'
import timeTableModule from './timeTableModule'
import {getUUID,getEncryptData,getDecryptData} from '@/utils/index'
export default {

    data(){
        return{
             startTime: '', //学期开始日期
            endTime: '',
            dateMap: '', // 所有数据
            currentDate: '', //点击选中的date,如：2020-09-12
            currentWeek: '', //当前选中周 如：2
            weekArr: [], //日期二维数组
            workSelectList:[], //切换周 的列表
            weekVisible:false, //控制显示week弹窗
            tableList: [
            ]
        }
    },
    components: {
     timeTableModule
  },
  computed: {
       //数字转汉字第2周  改为 第二周 
    weekToChi(data) {
      return NumToChinese(this.currentWeek) || ''
    },
    
    //当前选中的是最小周数，不能点击上一周
    isMinWeek(data) {
      return this.currentWeek <= 1
    },
    //当前选中的是最小周数，不能点击下一周
    isMaxWeek(data) {
      var weekLength = this.weekArr.length //总周数
      return this.currentWeek >= weekLength
    },
    //页面当前 月 英文显示
    mounthEn(data){
      var currentDate = this.currentDate //当前选中的天 2020-01-22
      var weekMap =  this.dateMap //日期map
      var currentDateFull = weekMap[currentDate] || {} //当前选中对应的具体数据 {fullYear:'2020-11-12',mounthEn:'May'}
      var currentWeek= this.weekArr[this.currentWeek-1]||[]
      var currentWeekFirstDay = currentWeek[0] || {} //当前周 的第一天 具体数据
      //判断当前周的第一天 与 当前天是否是同一周 ,是则返回 选中天的月；否则 选中周的月
      if(currentDateFull.weekIndex == currentWeekFirstDay.weekIndex){
        return currentDateFull.mounthEn
      }else{
        return currentWeekFirstDay.mounthEn
      }
    },
    //当前选中天的详细数据  *******重要数据*************
    currentDateFull(data){
      var currentDate = this.currentDate //当前选中的天 2020-01-22
      var weekMap =  this.dateMap //日期map
      var currentDateFull = weekMap[currentDate] || {} //当前选中对应的具体数据 {fullYear:'2020-11-12',
      return currentDateFull
    },
  },
  mounted(){
       // 获取学期开始结束日期
      this.initGetTermDate()
  },
  methods:{
       //1 获取学期开始结束日期
    initGetTermDate(){

      let params={"extId":this.$store.state.user.userInfo.schoolId,"customerId":this.$store.state.user.userInfo.customerId}
      const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
                var rand = getUUID()
    var newParams = getEncryptData(params, rand)
      getTermInfo(newParams).then((res)=>{
       toast.clear()
        if(res && res.rsCode=='AAAAAAA'){
        this.startTime= res.data.startTime //学期开始日期
          this.endTime= res.data.endTime
          this.termId=res.data.termId
        
        this.initSchedule()
      }else{
        this.$toast(res.rsMsg||'请求失败');
      }
      })
      
    },
    //2 获取学期开始结束日期后 初始化整个课表
    initSchedule() {
        var startTime = this.startTime
        var endTime = this.endTime
        var { dateMap, weekArr } = this.initCal(startTime, endTime)
        this.dateMap=dateMap
         this.weekArr=weekArr
        this.weekArrToChi() //生成周的列表
        this.initCurrentDate() //初始化当天选中 或 学期第一天
        this.getScheduleList() //获取节数据
     },
     //初始化当天选中 或 学期第一天
     initCurrentDate(){
      var startTime = this.startTime
      var endTime = this.endTime
      var currentDate = this.getCurrentTimeFormate()
      if(currentDate < startTime || currentDate>endTime){
        currentDate = startTime
      }
      var fullTime = this.dateMap[currentDate]||{}
      this.currentDate=currentDate
        this.currentWeek=fullTime.weekIndex
     },
     //获取当前时间的字符串
     getCurrentTimeFormate(){
      var currentDate = ''
      var next_date_formate = new Date()
        var next_dates_y = next_date_formate.getFullYear() + '-';
        var next_dates_m = (next_date_formate.getMonth() + 1 < 10) ? '0' + (next_date_formate.getMonth() + 1) + '-' : (next_date_formate.getMonth() + 1) + '-';
        var next_dates_d = (next_date_formate.getDate() < 10) ? '0' + next_date_formate.getDate() : next_date_formate.getDate();
        currentDate = next_dates_y + next_dates_m + next_dates_d;
        return currentDate
     },
    //点击具体天 如：星期一
    checkCurrentDate(event) {
      var selectDate = event.fullYear
      var startTime = this.startTime
      var endTime = this.endTime
      if(selectDate <  startTime || selectDate > endTime){
        return
      }
      this.currentDate=selectDate
      this.getScheduleList() //获取节数据
    },
    
    //隐藏显示周选择
    toggleWeekSelect(){
        
      var weekVisible1 = this.weekVisible
      this.weekVisible=!weekVisible1
      console.log(this.weekVisible)
    },
    //快速选择周
    changeWeekByPicker(value){
      this.currentWeek=value.index
        this.weekVisible=false //隐藏picker
     
    },
    //点击上一周
    currentWeekSub() {
      var isMinWeek = this.isMinWeek
      var currentWeek = this.currentWeek
      if(!isMinWeek){
        currentWeek -- 
        this.currentWeek=currentWeek
      }
    },
      //点击下一周
      currentWeekAdd() {
        var isMaxWeek = this.isMaxWeek
        var currentWeek = this.currentWeek
        if(!isMaxWeek){
          currentWeek ++
          this.currentWeek=currentWeek
        }
      },
 
    //生成周的列表
    weekArrToChi(){
      var weekArr = this.weekArr || []
      var workSelectList = []
      weekArr.forEach((item,index)=>{
        var weekItem  = {
          text:`第${NumToChinese(index+1) || ''}周`,
          index:index+1
        }
        workSelectList.push(weekItem)
      })
      this.workSelectList=workSelectList
    },
    //初始化日历Map
    initCal(startTime, endTime) {
      if (!startTime || !endTime) {
        return
      }
      var startTimeFill = this.getStartTimeFill(startTime)
      var endTimeTimeFill = this.getEndTimeFill(endTime)
      var timeArr = this.getdiffdate(startTimeFill, endTimeTimeFill)
      var dateMap = {}
      var weekArr = []
      var weekMap = {}
      var dayArr = []
      timeArr.forEach((item, index) => {
        //item 值为 2020-12-23
        var weekIndex = parseInt(index / 7) + 1 // 七天为一周
        dateMap[item] = {
          fullYear: item, //2020-12-23
          year: item.slice(0, 4), //2020
          mounth: item.slice(5, 7), //12
          mounthEn: this.getMounthEn(item), //月份英文 May
          day: item.slice(-2), //日期 号 23
          weekDayEn: this.geWeekDayEn(item), //星期 英文 Mon
          week: this.getWeek(item), //星期日
          weekIndex: weekIndex, //第几周
          weekIndexSup: NumToChinese(weekIndex), //第几周 文字大写
        }
        //构成二维数组
        if (!weekMap[weekIndex]) {
          dayArr = []
          weekMap[weekIndex] = true
          dayArr.push(dateMap[item])
          weekArr.push(dayArr)
        } else {
          dayArr.push(dateMap[item])
        }
      })
      return {
        dateMap,
        weekArr
      }
    },
    geWeekDayEn(time) {
      var date = new Date(time)
      var weekDay = date.getDay() //周几 如：1
      var map = {
        '0': 'Sun',
        '1': 'Mon',
        '2': 'Tue',
        '3': 'Wed',
        '4': 'Thur',
        '5': 'Fri',
        '6': 'Sat',
      }
      return map[weekDay] || weekDay
    },
    //学期第一天不是周一的情况 ，向前补足至周一，形成完整一周
    getStartTimeFill(time) {
      var date = new Date(time)
      var weekDay = date.getDay() //周几 如：1
      var weekFill = weekDay == 0 ? -6 : 1 - weekDay //需要向前补足至周一 需要的天数(0：周日六天，其他为当前减一)
      return weekDay == 1 ? time : getNextDate(time, weekFill)
    },
    //学期最后一天不是周日的情况 ，向后补足至周日，形成完整一周
    getEndTimeFill(time) {
      var date = new Date(time)
      var weekDay = date.getDay() //周几 如：1
      var weekFill = weekDay == 0 ? 0 : 7 - weekDay //需要向后补足至周一 需要的天数(0：周日六天，其他为当前减一)
      return weekDay == 0 ? time : getNextDate(time, weekFill)
    },

    //获取周几
    getWeek(time) {
      var weekMap = {
        '0': '星期日',
        '1': '星期一',
        '2': '星期二',
        '3': '星期三',
        '4': '星期四',
        '5': '星期五',
        '6': '星期六',
      }
      var date = new Date(time)
      var weekDay = date.getDay()
      return weekMap[weekDay] || weekDay
    },
    //根据日期获取月份的英文
    getMounthEn(time) {
      var munth = time.slice(5, 7)
      var mounthMap = {
        '01': 'Jan',
        '02': 'Feb',
        '03': 'Mar',
        '04': 'Apr',
        '05': 'May',
        '06': 'Jun',
        '07': 'Jul',
        '08': 'Aug',
        '09': 'Sept',
        '10': 'Oct',
        '11': 'Nov',
        '12': 'Dec',
      }
      return mounthMap[munth] || munth
    },

    //获取两个日期间所有日期
    getdiffdate(stime, etime) {
      //初始化日期列表，数组
      var diffdate = new Array();
      var i = 0;
      //开始日期小于等于结束日期,并循环
      while (stime <= etime) {
        diffdate[i] = stime;
        //获取开始日期时间戳
        var stime_ts = new Date(stime).getTime();
        //增加一天时间戳后的日期
        var next_date = stime_ts + (24 * 60 * 60 * 1000);
        //拼接年月日，这里的月份会返回（0-11），所以要+1
        var next_date_formate = new Date(next_date)
        var next_dates_y = next_date_formate.getFullYear() + '-';
        var next_dates_m = (next_date_formate.getMonth() + 1 < 10) ? '0' + (next_date_formate.getMonth() + 1) + '-' : (next_date_formate.getMonth() + 1) + '-';
        var next_dates_d = (next_date_formate.getDate() < 10) ? '0' + next_date_formate.getDate() : next_date_formate.getDate();
        stime = next_dates_y + next_dates_m + next_dates_d;
        //增加数组key
        i++;
      }
      return diffdate
    },
    //获取节数据
    getScheduleList(){
      // console.log('选中：' , this.currentDateFull)
      let { userInfo } =this.$store.state.user;
      let params={
        extId:userInfo.schoolId,
        studentId:userInfo.studentId,
        classId:userInfo.classId,
        startDate:this.currentDateFull.fullYear,
        termId:this.termId,
        dataSourcesType:userInfo.type,
        customerId:this.$store.state.user.userInfo.customerId
      }
      this.rand = getUUID()
      var newParams = getEncryptData(params , this.rand)
     const toast = this.$toast.loading({
            duration: 0, // 持续展示 toast
            forbidClick: true,
            message: '加载中',
            });
      courseSchedule(newParams).then((res)=>{
       toast.clear()
        if(res && res.rsCode=='AAAAAAA'){
          this.tableList=res.data.list
      }else{
       this.$toast(res.rsMsg||'请求失败');
      }
      })
    },

  }
}
</script>
<style scoped lang="less">
.wrap{
    background: #fff;
    min-height: 100%;
}
.weekBox{
  height: 30px;
  padding:16px ;
  border-top:1px solid #F2F2F2;
}   
.weekBox .thisWeek{
height: 30px;
width: 110px;
background-color: #F4F5F7;
border-radius:2px;
float: left;
text-align: center;
line-height: 30px;
color: #20242A;
font-size:15px;
}
.weekBox .thisWeek:active{
  background-color: #eaeaea;
}
.weekBox .otherWeek{
  float: left;
  color: #FE3E23;
  font-size:14px;
  line-height: 30px;
  margin-left:7px;
  box-sizing: border-box;
  padding: 0 5px;
  border-radius: 3px;
}

.otherWeek:active{
  background-color: #eaeaea;
}
.tabBox{
  width: 100%;
  height: 44px;
  background-color: #F4F5F7;
}
.tabBox .month{
  width: 12.5%;
  color: #20242A;
font-size:15px;
line-height: 44px;
float: left;
text-align: center;
}
.tabBox .date{
  width: 87.5%;
  float: left;
  color: #5B6066;
  font-size:12px;
  height: 44px;
}
.tabBox .date .tab{
  float: left;
  width: 14%;
  text-align: center;
  color: #5B6066;
}
.tabBox .date .tab .text{
 
  font-size: 12px;
  line-height: 20px;
}
.tabBox .tabColor{
  height: 49px;
  border-radius:0px 0px 8px 8px;
  background-color: #B52AF1;
  color: #fff!important;
  transition: .1s;
}
.top{
  margin: 25px 16px;
}
.top .week{
  color: #20242A;
  font-size:18px;
}
.top .date{
  margin-left: 16px;
  color: #91959A;
  font-size:12px;
}
.box .disabled{
  opacity: 0.4;
}
</style>