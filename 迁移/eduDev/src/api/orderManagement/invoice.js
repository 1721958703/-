import request from '../request'
import requestParam from '../requestParam'

const SITE = require('SITE')
const baseUrl = SITE['baseUrl']

// 查询订单
export function getlist (params) {
    return request({
        url:`${baseUrl}/auth/order/getlist`,
        method: 'post',
        data: requestParam(params)
    })
}
// 查询订单
export function invoice (params) {
    return request({
        url:`${baseUrl}/auth/order/invoice`,
        method: 'get',
        params: params
    })
}