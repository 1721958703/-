import request from '../request'
import requestParam from '../requestParam'

const SITE = require('SITE')
const baseUrl = SITE['baseUrl']
// 订单详情
export function getOrderStateList (params) {
    return request({
        url:`${baseUrl}/auth/order/getOrderStateList`,
        method: 'post',
        data: requestParam(params)
    })
}
// 卡主题
export function findCardSubjectList (params) {
    return request({
        url:`${baseUrl}/auth/bankDict/findCardSubjectList`,
        method: 'get',
        data: requestParam(params)
    })
}
// 卡工艺
export function findCardTechnologyList (params) {
    return request({
        url:`${baseUrl}/auth/bankDict/findCardTechnologyList`,
        method: 'get',
        data: requestParam(params)
    })
}
// 背景颜色
export function findBackgroudColorList (params) {
    return request({
        url:`${baseUrl}/auth/bankDict/findBackgroudColorList`,
        method: 'get',
        data: requestParam(params)
    })
}
// 角色下拉框
export function roleGetlist (params) {
    return request({
        url:`${baseUrl}/auth/role/getlist`,
        method: 'get',
        params: params
    })
}