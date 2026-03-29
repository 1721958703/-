import request from '../request'
import requestParam from '../requestParam'

const SITE = require('SITE')
const baseUrl = SITE['baseUrl']
// 用户列表
export function getlist (params) {
    return request({
        url:`${baseUrl}/auth/user/getlist`,
        method: 'get',
        params: params
    })
}

// 添加用户
export function addition (params) {
    return request({
        url:`${baseUrl}/auth/user/add`,
        method: 'post',
        data: requestParam(params)
    })
}
// 菜单列表
export function getMenuList (params) {
    return request({
        url:`${baseUrl}/auth/menu/getMenuList`,
        method: 'post',
        data: requestParam(params)
    })
}
// 修改信息
export function userEdit (params) {
    return request({
        url:`${baseUrl}/auth/user/edit`,
        method: 'post',
        data: requestParam(params)
    })
}
// 重置密码
export function resetPassword (params) {
    return request({
        url:`${baseUrl}/auth/user/resetPassword`,
        method: 'post',
        data: requestParam(params)
    })
}
// 删除用户
export function deleteUserInfo (params) {
    return request({
        url:`${baseUrl}/auth/user/deleteUserInfo`,
        method: 'get',
        params: params
    })
}
// 修改密码
export function updatePassword (params) {
    return request({
        url:`${baseUrl}/auth/user/updatePassword`,
        method: 'post',
        data: requestParam(params)
    })
}