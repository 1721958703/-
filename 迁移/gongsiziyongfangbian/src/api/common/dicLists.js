import request from '../request'
import requestParam from '../requestParam'

const SITE = require('SITE')
const dictUrl = SITE['dictUrl']


// 字典表查询
export function getDataListByTypeArray(params) {
    return request({
        url: `${dictUrl}/base/dict/getDataListByTypeArray`,
        method: 'post',
        data: requestParam(params)
    })
}