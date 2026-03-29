import request from '../request'
import requestParam from '../requestParam'

const SITE = require('SITE')
const baseUrl = SITE['baseUrl']

export function getlist (params) {
    return request({
        url:`${baseUrl}/auth/order/getlist`,
        method: 'post',
        data: requestParam(params)
    })
}
export function getOrderDetail (params) {
    return request({
        url:`${baseUrl}/auth/order/getOrderDetail`,
        method: 'post',
        data: requestParam(params)
    })
}
export function manualRefund (params) {
    return request({
        url:`${baseUrl}/auth/order/manualRefund`,
        method: 'get',
        params: params
    })
}
export function manualBackUp (params) {
    return request({
        url:`${baseUrl}/auth/order/manualBackUp`,
        method: 'get',
        params: params
    })
}
// 发送订单
export function manualSendOrderFromFactory (params) {
    return request({
        url:`${baseUrl}/auth/order/manualSendOrderFromFactory`,
        method: 'get',
        params: params
    })
}