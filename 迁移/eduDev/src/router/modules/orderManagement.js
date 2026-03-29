import layout from '@/layout'
const _import = require('../import-prod')
export const orderManagementRoutes = [{
    path: 'orderManagement',
    component: layout,
    name: 'orderManagement',
    meta: { title: '订单管理', icon: 'el-icon-s-grid' },
    children: [
        {
            path: 'orderManagement/orderInquiry',
            component: _import("orderManagement/orderInquiry/index.vue"),
            name: 'orderInquiry',
            meta: { title: '订单查询', icon: 'el-icon-s-grid' },
           
        },{
            path: 'orderManagement/invoice',
            component: _import("orderManagement/invoice/index.vue"),
            name: 'invoice',
            meta: { title: '发票查询', icon: 'el-icon-s-grid' },
           
        },{
            path: 'orderManagement/statistical',
            component: _import("orderManagement/statistical/index.vue"),
            name: 'statistical',
            meta: { title: '统计功能', icon: 'el-icon-s-grid' },
           
        }
    ]
}]
