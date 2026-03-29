/**
 * Created by PanJiaChen on 16/11/18.
 */

/**
 * @param {string} path
 * @returns {Boolean}
 */
export function isExternal(path) {
  return /^(http[s]?:|mailto:|tel:)/.test(path)
}

/**
 * URL地址
 * @param {*} s
 */
export function isURL (s) {
    return /^http[s]?:\/\/.*/.test(s)
}

/**
 * 邮箱
 * @param {*} s
 */
export function isEmail (s) {
    return /^([a-zA-Z0-9_-])+@([a-zA-Z0-9_-])+((.[a-zA-Z0-9_-]{2,3}){1,2})$/.test(s)
}

/**
 * 手机号码
 * @param {*} s
 */
// export function isMobile (s) {
//     return /^1[0-9]{10}$/.test(s)
// }
export function isMobile(rule, value, callback) {
    if(value){
        var reg =/^1[3456789]\d{9}$/;
        if(!reg.test(value)){
            callback(new Error('请输入正确的手机号格式'));
        }
        callback();
    }
};
/**
 * 电话号码
 * @param {*} s
 */
// export function isPhone (s) {
//     return /^([0-9]{3,4}-)?[0-9]{7,8}$/.test(s)
// }
export function isPhone(rule, value, callback) {
    if(value){
        var reg =/^([0-9]{3,4}-)?[0-9]{7,8}$/;
        if(!reg.test(value)){
            callback(new Error('请输入正确的座机号格式'));
        }
        callback();
    }
};
// 入字母数字组合，且不能为大写字母
export function ruleAlphanumeric(rule, value, callback) {
    if(value){
        var reg =/^(?![0-9]+$)(?![a-z]+$)[0-9a-z]{1,}$/;
        if(!reg.test(value)){
            callback(new Error('字母数字组合，且不能为大写字母'));
        }
        callback();
    }
};
// 字母 数字
export function ruleNumberAlphabet(rule, value, callback) {
    if(value){
        var reg =/^[0-9A-Za-z]{1,8}$/;
        if(!reg.test(value)){
            callback(new Error('请输入1-8位字母或数字'));
        }
        callback();
    }
};
// 字母 数字 _
export function rule_NumberAlphabet(rule, value, callback) {
    if(value){
        var reg =/^[0-9A-Za-z_]{1,8}$/;
        if(!reg.test(value)){
            callback(new Error('请输入字母数字或_'));
        }
        callback();
    }
};
// 数字 - ，
export function rule_Number(rule, value, callback) {
    if(value){
        var reg =/^[0-9-，,]+$/;
        if(!reg.test(value)){
            callback(new Error('请输入数字或-或，'));
        }
        callback();
    }
};
// 请输入数字
export function ruleNum(rule, value, callback) {
    if(value){
        var reg =/^[0-9]+$/;
        if(!reg.test(value)){
            callback(new Error('请输入数字'));
        }
        callback();
    }
};
// 不含有特殊字符名称
export function ruleAlphanumerics(rule, value, callback) {
    if(value){
        var reg =/^([\u4e00-\u9fa5a-zA-Z0-9]{1,10})$/;
        if(!reg.test(value)){
            callback(new Error('1-10位不含有特殊字符名称'));
        }
        callback(); 
    }
};
// 不含有特殊字符名称1-30
export function ruleAlphanumerics_num(rule, value, callback) {
    if(value){
        var reg =/^([\u4e00-\u9fa5a-zA-Z0-9]{1,30})$/;
        if(!reg.test(value)){
            callback(new Error('1-30位不含有特殊字符名称'));
        }
        callback(); 
    }
};
//中文名称
export function ruleChineses(rule, value, callback) {
    if(value){
        var reg =/^([\u4e00-\u9fa5]){1,}$/;
        if(!reg.test(value)){
            callback(new Error('请输入中文名称'));
        }
        callback();
    }
};
//中文 英文 数字 ，
export function rule_Chineses(rule, value, callback) {
    if(value){
        var reg =/^([\u4e00-\u9fa5|0-9A-Za-z,，])+$/;
        if(!reg.test(value)){
            callback(new Error('请输入中文英文数字逗号格式'));
        }
        callback();
    }
};
// 1-8位中文名称
export function ruleChinese(rule, value, callback) {
    if(value){
        var reg =/^([\u4e00-\u9fa5]){1,8}$/;
        if(!reg.test(value)){
            callback(new Error('请输入1-8位中文名称'));
        }
        callback();
    }
};
// 8-16位字母数字特殊字符组合密码
export function specialSituation(rule, value, callback) {
    if(value){
        var reg =/^(?:(?=.*[0-9].*)(?=.*[A-Za-z].*)(?=.*[#!@].*))[#!@^_`0-9A-Za-z]{8,16}$/;
        if(!reg.test(value)){
            callback(new Error('8-16位字母数字加!@#组合密码'));
        }
        callback();
    }
};
// #开头  颜色编码
export function colorPicker(rule, value, callback) {
    if(value){
        var reg =/^#([a-zA-Z0-9]){6}$/;
        if(!reg.test(value)){
            callback(new Error('正确编码格式 #000000'));
        }
        callback();
    }
};




