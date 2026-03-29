import request from '../request'
import requestParam from '../requestParam'

const SITE = require('SITE')
const baseUrl = SITE['baseUrl']

export function getStatisticsCardInfo(params) {
    return request({
        url: `${baseUrl}/auth/order/getStatisticsCardInfo`,
        method: 'post',
        data: requestParam(params)
    })
}
export function exportStatisticsCardInfo(params) {
    return request({
        url: `${baseUrl}/auth/excel/exportStatisticsCardInfo`,
        method: 'post',
        isDownload:true,
        responseType:'blob',
        data: requestParam(params)
    })
}
