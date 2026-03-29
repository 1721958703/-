import request from '../request'
import requestParam from '../requestParam'

const SITE = require('SITE')
const baseUrl = SITE['baseUrl']
// 支行列表
export function findBankList(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/findBankList`,
        method: 'get',
        params: params
    })
}
//---------------
// 卡主题
export function findCardSubjectList(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/findCardSubjectList`,
        method: 'get',
        params: params
    })
}
//修改添加卡主题
export function addOrUpdateCardSubjectList(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/addOrUpdateCardSubjectList`,
        method: 'post',
        data: requestParam(params)
    })
}

//------------------------
// 卡工艺
export function findCardTechnologyList(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/findCardTechnologyList`,
        method: 'get',
        params: params
    })
}
//修改添加卡工艺
export function addOrUpdateCardTechnology(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/addOrUpdateCardTechnology`,
        method: 'post',
        data: requestParam(params)
    })
}

//------------------------
// 卡背景色 
export function findBackgroudColorList(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/findBackgroudColorList`,
        method: 'get',
        params: params
    })
}
//修改添加卡背景色
export function addOrUpdateBackroudColor(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/addOrUpdateBackroudColor`,
        method: 'post',
        data: requestParam(params)
    })
}

//------------------------

// 卡版面 
export function findCardTypographyList(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/findCardTypographyList`,
        method: 'get',
        params: params
    })
}
// 修改
export function updateBankDictInfo(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/updateBankDictInfo`,
        method: 'post',
        data: requestParam(params)
    })
}
// 添加
export function saveBankInfo(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/saveBankInfo`,
        method: 'post',
        data: requestParam(params)
    })
}

// getBranchListByParams
// QL list
export function getBranchListByParams(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/getBranchListByParams`,
        method: 'post',
        data: requestParam(params)
    })
}
// QL 
export function getSysRegionList(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/getSysRegionList`,
        method: 'get',
        params: params
    })
}
// QL add
export function insertBranchInfo(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/insertBranchInfo`,
        method: 'post',
        data: requestParam(params)
    })
}
// QL updata
export function updateBranchInfo(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/updateBranchInfo`,
        method: 'post',
        data: requestParam(params)
    })
}
//WS list
export function findBranchList(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/findBranchList`,
        method: 'get',
        params: params
    })
}
export function getBankNameList(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/getBankNameList`,
        method: 'get',
        params: params
    })
}
export function getBankSubList(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/getBankSubList`,
        method: 'get',
        params: params
    })
}
export function saveBranchInfo(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/saveBranchInfo`,
        method: 'post',
        data: requestParam(params)
    })
}
export function updateBranch(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/updateBranch`,
        method: 'post',
        data: requestParam(params)
    })
}
//---------------------------
//分行列表
export function findBankSubList(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/findBankSubList`,
        method: 'get',
        params: params
    })
}
//分行添加
export function saveBankSubInfo(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/saveBankSubInfo`,
        method: 'post',
        data: requestParam(params)
    })
}
//分行修改
export function updateBankSubInfo(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/updateBankSubInfo`,
        method: 'post',
        data: requestParam(params)
    })
}
//------------------------
// 支行列表
export function queryBranchInfoListByParams(params) {
    return request({
        url: `${baseUrl}/auth/bankDict/queryBranchInfoListByParams`,
        method: 'post',
        data: requestParam(params)
    })
}
//支行add
// export function insertBranchInfo(params) {
//     return request({
//         url: `${baseUrl}/auth/bankDict/insertBranchInfo`,
//         method: 'post',
//         data: requestParam(params)
//     })
// }
// 支行修改
// export function updateBranchInfo(params) {
//     return request({
//         url: `${baseUrl}/auth/bankDict/updateBranchInfo`,
//         method: 'post',
//         data: requestParam(params)
//     })
// }
// 下载齐鲁模板
export function downLoadExcel(params) {
    return request({
        url: `${baseUrl}/auth/excel/downLoadExcel`,
        method: 'post',
        data: requestParam(params),
        isDownload:true,
        responseType:'blob',
    })
}
// 下载徽商模板
export function downLoadHSExcel(params) {
    return request({
        url: `${baseUrl}/auth/excel/downLoadHSExcel`,
        method: 'post',
        data: requestParam(params),
        isDownload:true,
        responseType:'blob',
    })
}
// 齐鲁导入
export function importBranchInfoExcel(params) {
    return request({
        url: `${baseUrl}/auth/excel/importBranchInfoExcel`,
        method: 'post',
        data: params
        // isDownload:true,
        // responseType:'blob',
    })
}
// 徽商导入
export function importHSBranchInfoExcel(params) {
    return request({
        url: `${baseUrl}/auth/excel/importHSBranchInfoExcel`,
        method: 'post',
        data: params
        // isDownload:true,
        // responseType:'blob',
    })
}
// 提交齐鲁
export function insertBranchInfoExcel(params) {
    return request({
        url: `${baseUrl}/auth/excel/insertBranchInfoExcel`,
        method: 'post',
        data: requestParam(params),
    })
}
// 提交徽商
export function insertHsBranchInfoExcel(params) {
    return request({
        url: `${baseUrl}/auth/excel/insertHsBranchInfoExcel`,
        method: 'post',
        data: requestParam(params),
    })
}

