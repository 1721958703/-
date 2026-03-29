import request from '../request'
import requestParam from '../requestParam'

const SITE = require('SITE')
const baseUrl = SITE['baseUrl']

export function login (params) {
    return request({
        url:`${baseUrl}/auth/user/logon`,
        method: 'post',
        data: requestParam(params)
    })
}
export function userLogout (params) {
    return request({
        url:`${baseUrl}/auth/user/logout`,
        method: 'post',
        data: requestParam(params)
    })
}