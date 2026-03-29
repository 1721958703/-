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
export function getMenuList (params) {
    return request({
        url:`${baseUrl}/auth/menu/getMenuList`,
        method: 'post',
        data: requestParam(params)
    })
}

// 添加菜单
export function addMenu (params) {
    return request({
        url:`${baseUrl}/auth/menu/addMenu`,
        method: 'post',
        data: requestParam(params)
    })
}
// 修改菜单
export function editMenu (params) {
    return request({
        url:`${baseUrl}/auth/menu/editMenu`,
        method: 'post',
        data: requestParam(params)
    })
}
// 删除菜单
export function deleteMenu (params) {
    return request({
        url:`${baseUrl}/auth/menu/deleteMenu`,
        method: 'get',
        params: params
    })
}