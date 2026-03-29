import request from '../request'
import requestParam from '../requestParam'

const SITE = require('SITE')
const sam = SITE['samUrl']

// 根据id查询数据
export function getDataById(params) {
    return request({
        url: `${sam}/sam/orgext/getDataById`,
        method: 'post',
        data: requestParam(params)
    })
}
// 修改数据信息
export function updateData(params) {
    return request({
        url: `${sam}/sam/orgext/updateData`,
        method: 'post',
        data: requestParam(params)
    })
}
