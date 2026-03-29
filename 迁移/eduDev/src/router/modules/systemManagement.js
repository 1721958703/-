import layout from '@/layout'
const _import = require('../import-prod')
export const systemManagementRoutes = [{
    path: 'systemManagement',
    component: layout,
    name: 'systemManagement',
    meta: { title: '系统管理', icon: 'el-icon-s-grid' },
    children: [
        {
            path: 'systemManagement/userManagement',
            component: _import("systemManagement/userManagement/index.vue"),
            name: 'userManagement',
            meta: { title: '用户管理', icon: 'el-icon-s-grid' },
           
        },{
            path: 'systemManagement/roleManagement',
            component: _import("systemManagement/roleManagement/index.vue"),
            name: 'roleManagement',
            meta: { title: '角色管理', icon: 'el-icon-s-grid' },
        },{
            path: 'systemManagement/menuManagement',
            component: _import("systemManagement/menuManagement/index.vue"),
            name: 'menuManagement',
            meta: { title: '菜单管理', icon: 'el-icon-s-grid' },
           
        },{
            path: 'systemManagement/operationLog',
            component: _import("systemManagement/operationLog/index.vue"),
            name: 'operationLog',
            meta: { title: '操作日志', icon: 'el-icon-s-grid' },
           
        },{
            path: 'systemManagement/loginLog',
            component: _import("systemManagement/loginLog/index.vue"),
            name: 'loginLog',
            meta: { title: '登录日志', icon: 'el-icon-s-grid' },
           
        }
    ]
}]
