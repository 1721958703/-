// import qs from 'qs';
// import {SM3} from "@/utils/encode/SM3";
// import {SM4Encode} from "@/utils/encode/SM4";
import store from '@/store/index'
import {sendMsgDate} from '@/API/sendMsg'
const CryptoJS = require("crypto-js");
import { JSEncrypt } from 'jsencrypt' 



//加解密key 私钥值，要和后端的key相同
function Encrypt(word, rand) {
  var key = CryptoJS.enc.Utf8.parse(rand);
  var srcs = CryptoJS.enc.Utf8.parse(word);
  var encrypted = CryptoJS.AES.encrypt(srcs, key, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7
  });
  return encrypted.toString();
}

function Decrypt(word, rand) {
  var key = CryptoJS.enc.Utf8.parse(rand);
  var decrypt = CryptoJS.AES.decrypt(word, key, {
    mode: CryptoJS.mode.ECB,
    padding: CryptoJS.pad.Pkcs7
  });
  return CryptoJS.enc.Utf8.stringify(decrypt).toString();
}
//加密
export function getEncryptData(params, rand, type = 'Object') {
  var paramStr = params
  if (type == 'Object') {
    paramStr = JSON.stringify(params)
  }
  var data = Encrypt(paramStr, rand)
  var encrypt = new JSEncrypt()
  var publicKey = store.state.user.publicKey
  encrypt.setPublicKey(publicKey);
  var encrypted = encrypt.encrypt(rand);

  // 创建json对象
  var json = {
    "requestData": data,
    "encrypted": encrypted
  };
  return json
}
//解密
export function getDecryptData(word,rand,type='Object'){
  var decData = ''
  try{
    decData = Decrypt(word,rand)
  }catch(e){}
  if(decData&&type=='Object'){
    return JSON.parse(decData)
  }else{
    return decData
  }
}


/**
 * 仅解密,单独使用 （仅后端加密，前端解密）
 * @param {String} word 
 * @param {String} type    Object则会JSON.parse(data)
 * @returns {String}
 */
export function getSimpDecryptData(word, type = 'Object') {
  var rand = store.state.user.simpDecryptKey
  var decData = ''
  try {
    decData = Decrypt(word, rand)
  } catch (e) { }
  if (decData && type == 'Object') {
    return JSON.parse(decData)
  } else {
    return decData
  }

}

//logout 清除 登陆信息
export function clearLoginInfo (){
  var userInfo = store.state.user.userInfo
  userInfo.studentId = ''
  userInfo.schoolId = ''
  userInfo.customerNo = ''
  userInfo.customerId = ''
  userInfo.headerImg = ''
  userInfo.nickName = ''
  userInfo.telphone = ''
  userInfo.status = ''
  userInfo.departmentNo = ''
  userInfo.type = ''
  userInfo.classId=''
  userInfo.className=''
  userInfo.masterFlag=''
  userInfo.familyId=''
  store.commit('user/updateUserInfo',userInfo)
  store.commit('user/updateToken','')
  store.commit('user/updateClassList',[])
}

//发送给后端 保存当前用户登录时间 用于统计人数
export function sendMsgDateHand(){
  var userInfo = store.state.user.userInfo
  var mobile = userInfo.telphone
  var orgId = userInfo.schoolId
  if(mobile&&orgId){
    var params = {
      mobile,
      orgId
    }
    sendMsgDate(params)
  }

}



/**
 * 获取uuid
 */
export function getUUID() {
  return 'xxxxxxxxxxxx4xyx'.replace(/[xy]/g, c => {
    return (c === 'x' ? (Math.random() * 16 | 0) : ('r&0x3' | '0x8')).toString(16)
  })
  // return 'xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx'.replace(/[xy]/g, c => {
  //   return (c === 'x' ? (Math.random() * 16 | 0) : ('r&0x3' | '0x8')).toString(16)
  // })
}
export function fileOrBlobToDataURL(obj, cb) {
  var a = new FileReader();
  a.readAsDataURL(obj);
  a.onload = function (e) {
    cb(e.target.result);
  };
}
/*
* 节流
* this.later=later(info=>{
  this.getScroll(info)
},  500)
* */

export function later(fn, delay = 200, atBegin = true) {
  let timer = null, last = 0, during;
  return function () {
    let self = this, args = arguments;
    var exec = function () {
      fn.apply(self, args);
    }
    if (atBegin && !timer) {
      exec();
      atBegin = false;
    } else {
      during = Date.now() - last;
      if (during > delay) {
        exec();
      } else {
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
          exec();
        }, delay);
      }
    }
    last = Date.now();
  }
}

export function getStyle(ele, attr) {
  var style = null;
  if (window.getComputedStyle) {
    style = window.getComputedStyle(ele, null);
  } else {
    style = ele.currentStyle;
  }

  return style[attr];
}

export function priceFormate(value) {
  var val = value || 0
  var newVal = (val / 100).toFixed(2)
  return newVal
}

/*
* 节点自动 展示在可见区域
* @param {dom}
* @param {duration}
* */
export function resetDomIntoView(dom, duration = 500) {
  setTimeout(function () {
    dom.scrollIntoView({ block: "start", behavior: "smooth" }); //end
    // dom.scrollIntoViewIfNeeded(false);
  }, duration);
}
/*
* 获取 后七天
* @param {days}
* @param {todate}
* */
export function getDates(days, todate = getCurrentMonthFirst()) {
  //todate默认参数是当前日期，可以传入对应时间
  var dateArry = [];
  for (var i = 0; i < days; i++) {
    var dateObj = dateLater(todate, i);
    dateArry.push(dateObj)
  }
  return dateArry;
}
/**
 * 传入时间后几天
 * param：传入时间：dates:"2018-04-02",later:往后多少天
 */
function dateLater(dates, later) {
  let dateObj = {};
  let show_day = new Array('星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六');
  let date = new Date(dates);
  date.setDate(date.getDate() + later);
  let day = date.getDay();
  dateObj.year = date.getFullYear();
  dateObj.month = ((date.getMonth() + 1) < 10 ? ("0" + (date.getMonth() + 1)) : date.getMonth() + 1);
  dateObj.day = (date.getDate() < 10 ? ("0" + date.getDate()) : date.getDate());
  dateObj.week = show_day[day];
  dateObj.weekNum = day;
  return dateObj;
}
//获取当前时间
function getCurrentMonthFirst() {
  var date = new Date();
  var todate = date.getFullYear() + "-" + ((date.getMonth() + 1) < 10 ? ("0" + (date.getMonth() + 1)) : date.getMonth() + 1) + "-" + (date.getDate() < 10 ? ("0" + date.getDate()) : date.getDate());
  return todate;
}

export function isIos() {
  var u = navigator.userAgent;
  var isIos = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
  return isIos
}
export function isWexin() {
  var ua = navigator.userAgent.toLowerCase();
  var isWeixin = ua.indexOf('micromessenger') != -1;
  return isWeixin
}


export const getQueryString = name => {
  var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
  var r = window.location.search.substr(1).match(reg); //获取url中"?"符后的字符串并正则匹配
  var context = "";
  if (r != null)
    context = r[2];
  reg = null;
  r = null;
  return context == null || context == "" || context == "undefined" ? "" : context;
}
//获取指定字符的 参数
export const getQueryStringByVal = (url='',name) => {
  var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i"); 
  var search = url.split('?')[1]||''
  var r =search.match(reg); //获取url中"?"符后的字符串并正则匹配
  var context = ""; 
  if (r != null) 
     context = r[2]; 
  reg = null; 
  r = null; 
  return context == null || context == "" || context == "undefined" ? "" : context; 
}

export function changeTitle (title){
  //利用iframe的onload事件刷新页面
     document.title =title|| '';
}
//获取日期前后n天 day为-则过去
export const getNextDate = (date, day)=> { 
  　　var dd = new Date(date);
      // 对于day一定要Number 
  　　dd.setDate(dd.getDate() + Number(day)); 
  　　var y = dd.getFullYear();
  　　var m = dd.getMonth() + 1 < 10 ? "0" + (dd.getMonth() + 1) : dd.getMonth() + 1;
  　　var d = dd.getDate() < 10 ? "0" + dd.getDate() : dd.getDate();
  　　return y + "-" + m + "-" + d;
  }
//阿拉伯数字转中文数字
export const NumToChinese = num =>  {
if (!/^\d*(\.\d*)?$/.test(num)) {
   console.log('Number is wrong!')
    return "";
}
var AA = new Array("零", "一", "二", "三", "四", "五", "六", "七", "八", "九");
var BB = new Array("", "十", "百", "千", "万", "亿", "点", "");
var a = ("" + num).replace(/(^0*)/g, "").split("."),
    k = 0,
    re = "";
for (var i = a[0].length - 1; i >= 0; i--) {
    switch (k) {
        case 0:
            re = BB[7] + re;
            break;
        case 4:
            if (!new RegExp("0{4}\\d{" + (a[0].length - i - 1) + "}$").test(a[0]))
                re = BB[4] + re;
            break;
        case 8:
            re = BB[5] + re;
            BB[7] = BB[5];
            k = 0;
            break;
    }
    if (k % 4 == 2 && a[0].charAt(i + 2) != 0 && a[0].charAt(i + 1) == 0) re = AA[0] + re;
    if (a[0].charAt(i) != 0) re = AA[a[0].charAt(i)] + BB[k % 4] + re;
    k++;
}
if (a.length > 1) //加上小数部分(如果有小数部分) 
{
    re += BB[6];
    for (var i = 0; i < a[1].length; i++) re += AA[a[1].charAt(i)];
}
return re;
};

/*
* 获取两个日期中的所有时间
* @param stime 开始时间  2019-01-12
* @param etime 结束时间  2019-01-13
*
* return [
*   {
*     disabled:true  周六日,
*     text:'2019-01-11',
*     fullText:'2019-01-11 周六',
*    }
* ]
* */
export  function  getRecDateArr(stime, etime) {
  var weekMap={
    '0':'周日',
    '1':'周一',
    '2':'周二',
    '3':'周三',
    '4':'周四',
    '5':'周五',
    '6':'周六',
  }
  //初始化日期列表，数组
  var diffdate = new Array();
  var i = 0;
  //开始日期小于等于结束日期,并循环
  while (stime <= etime) {
    var dateMap  = {
      text:'',
      disabled:false,
      fullText:''
    }
    var stime_sin = new Date(stime).getTime();
    var week = new Date(stime_sin).getDay()
    dateMap['text'] = stime
    dateMap['fullText'] = `${stime} ${weekMap[week]||''}`
   /* if(week=='0'||week=='6'){
      dateMap['disabled'] = true
    }*/
    diffdate[i] = dateMap;
    //获取开始日期时间戳
    var stime_ts = new Date(stime).getTime();
    //增加一天时间戳后的日期
    var next_date = stime_ts + (24 * 60 * 60 * 1000);
    //拼接年月日，这里的月份会返回（0-11），所以要+1
    var next_dates_y = new Date(next_date).getFullYear() + '-';
    var next_dates_m = (new Date(next_date).getMonth() + 1 < 10) ? '0' + (new Date(next_date).getMonth() + 1) + '-' : (new Date(next_date).getMonth() + 1) + '-';
    var next_dates_d = (new Date(next_date).getDate() < 10) ? '0' + new Date(next_date).getDate() : new Date(next_date).getDate();
    stime = next_dates_y + next_dates_m + next_dates_d;
    //增加数组key
    i++;

  }
  return diffdate
}

//获取现在日期
export function  getNowFormatDate() {
  var date = new Date();
  var seperator1 = "-";
  var year = date.getFullYear();
  var month = date.getMonth() + 1;
  var strDate = date.getDate();
  if (month >= 1 && month <= 9) {
    month = "0" + month;
  }
  if (strDate >= 0 && strDate <= 9) {
    strDate = "0" + strDate;
  }
  var currentdate = year + seperator1 + month + seperator1 + strDate;
  return currentdate;
}


/**
 * 树形数据转换
 * @param {*} data
 * @param {*} id
 * @param {*} pid
 */
export function treeDataTranslate (data, id = 'id', pid = 'parentId') {
    var res = []
    var temp = {}
    for (var i = 0; i < data.length; i++) {
      temp[data[i][id]] = data[i]
    }
    for (var k = 0; k < data.length; k++) {
      if (temp[data[k][pid]] && data[k][id] !== data[k][pid]) {
        if (!temp[data[k][pid]]['children']) {
          temp[data[k][pid]]['children'] = []
        }
        if (!temp[data[k][pid]]['_level']) {
          temp[data[k][pid]]['_level'] = 1
        }
        data[k]['_level'] = temp[data[k][pid]]._level + 1
        temp[data[k][pid]]['children'].push(data[k])
      } else {
        res.push(data[k])
      }
    }
    return res
  }
//获取当前时 分
export  function CurentTime() {
  var now = new Date();
  var hh = now.getHours();            //时
  var mm = now.getMinutes();          //分
  // var ss = now.getSeconds();           //秒
  var clock ='';
  if(hh < 10)
    clock += "0";
  clock += hh + ":";
  if (mm < 10)
    clock += '0';
  clock += mm ;
  return(clock);
}
