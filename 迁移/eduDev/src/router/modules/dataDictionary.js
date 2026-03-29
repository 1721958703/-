import layout from '@/layout'
const _import = require('../import-prod')
export const dataDictionary = [
    {
        path: 'dataDictionary',
        component: layout,
        name: 'dataDictionary',
        meta: { title: '数据字典', icon: 'el-icon-s-grid' },
        children: [
            {
                path: 'dataDictionary/backgroundColor',
                component: _import("dataDictionary/backgroundColor/index.vue"),
                name: 'backgroundColor',
                meta: { title: '背景颜色', icon: 'el-icon-s-grid' },

            }, {
                path: 'dataDictionary/cardCraft',
                component: _import("dataDictionary/cardCraft/index.vue"),
                name: 'cardCraft',
                meta: { title: '卡工艺', icon: 'el-icon-s-grid' },

            }, {
                path: 'dataDictionary/cardTheme',
                component: _import("dataDictionary/cardTheme/index.vue"),
                name: 'cardTheme',
                meta: { title: '卡主题', icon: 'el-icon-s-grid' },

            }, {
                path: 'dataDictionary/bankBranch',
                component: _import("dataDictionary/bankBranch/index.vue"),
                name: 'bankBranch',
                meta: { title: '银行支行', icon: 'el-icon-s-grid' },

            }, {
                path: 'dataDictionary/QlbankBranch',
                component: _import("dataDictionary/QlbankBranch/index.vue"),
                name: 'QlbankBranch',
                meta: { title: '齐鲁支行网点', icon: 'el-icon-s-grid' },

            }, {
                path: 'dataDictionary/WSbankBranch',
                component: _import("dataDictionary/WSbankBranch/index.vue"),
                name: 'WSbankBranch',
                meta: { title: '微商银行网点', icon: 'el-icon-s-grid' },

            }, {
                path: 'dataDictionary/FbankBranch',
                component: _import("dataDictionary/FbankBranch/index.vue"),
                name: 'FbankBranch',
                meta: { title: '分行银行', icon: 'el-icon-s-grid' },

            }, {
                path: 'dataDictionary/ZbankBranch',
                component: _import("dataDictionary/ZbankBranch/index.vue"),
                name: 'ZbankBranch',
                meta: { title: '支行银行', icon: 'el-icon-s-grid' },

            }
        ]
    },]
