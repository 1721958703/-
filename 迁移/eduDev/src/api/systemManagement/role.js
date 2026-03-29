import request from '../request'
import requestParam from '../requestParam'

const SITE = require('SITE')
const baseUrl = SITE['baseUrl']

// 角色列表
export function getMenuList (params) {
    return request({
        url:`${baseUrl}/auth/menu/getMenuList`,
        method: 'post',
        data: requestParam(params)
    })
}
// 添加角色
export function roleAdd (params) {
    return request({
        url:`${baseUrl}/auth/role/add`,
        method: 'post',
        data: requestParam(params)
    })
}
// 删除角色
export function deleteRole (params) {
    return request({
        url:`${baseUrl}/auth/role/deleteRole`,
        method: 'get',
        params: params
    })
}
//修改角色
export function assign (params) {
    return request({
        url:`${baseUrl}/auth/role/assign`,
        method: 'post',
        data: requestParam(params)
    })
}
// 角色权限
export function RoleMenuList (params) {
    return request({
        url:`${baseUrl}/auth/role/getMenuList`,
        method: 'get',
        params: params
    })
}