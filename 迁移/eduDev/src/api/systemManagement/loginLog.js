import request from '../request'
import requestParam from '../requestParam'

const SITE = require('SITE')
const baseUrl = SITE['baseUrl']
// 用户列表
// export function getlist (params) {
//     return request({
//         url:`${baseUrl}/auth/user/getlist`,
//         method: 'get',
//         params: params
//     })
// }

// 菜单列表
export function getLoginLog (params) {
    return request({
        url:`${baseUrl}/auth/log/getLoginLog`,
        method: 'get',
        params: params
    })
}
