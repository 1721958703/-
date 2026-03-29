import layout from '@/layout'
const _import = require('./import-prod')
export const cardShowRoutes = [{
    path: 'card11',
    component: layout,
    name: 'card/card11',
    meta: { title: 'card', icon: 'admin' },
    children: [
        {
            path: 'card22',
            component: layout,
            name: 'card22',
            meta: { title: '账户管理', icon: 'admin' },
            children: [
                {
                    path: 'card/account',
                    component: _import('card/account/accountAll/account'),
                    name: 'card/account',
                    meta: { title: '账户总览', icon: 'admin' }
                },{
                    path: 'card/CardBrowsing',
                    component: _import('card/account/CardBrowsing/CardBrowsing'),
                    name: 'card/CardBrowsing',
                    meta: { title: '卡片浏览', icon: 'admin' }
                },{
                    path: 'card/openAccount',
                    component: _import('card/account/openAccount/openAccount'),
                    name: 'card/openAccount',
                    meta: { title: '开户', icon: 'admin' }
                },
            ]
        },{
            path: 'card33',
            component: layout,
            name: 'card33',
            meta: { title: '子系统管理', icon: 'admin' },
            children: [
                {
                    path: 'card/Subsystem',
                    component: _import('card/Subsystem/subsystem/Subsystem'),
                    name: 'card/Subsystem',
                    meta: { title: '子系统管理', icon: 'admin' }
                },
            ]
        },{
            path: 'card44',
            component: layout,
            name: 'card44',
            meta: { title: '卡片管理', icon: 'admin' },
            children: [
                {
                    path: 'card/carddev',
                    component: _import('card/carddev/open/carddev'),
                    name: 'card/carddev',
                    meta: { title: '开片', icon: 'admin' }
                },
            ]
        },{
            path: 'card55',
            component: layout,
            name: 'card55',
            meta: { title: '秘钥管理', icon: 'admin' },
            children: [
                {
                    path: 'card/stair',
                    component: _import('card/privatekey/stair/stair'),
                    name: 'card/stair',
                    meta: { title: '一级秘钥', icon: 'admin' }
                },{
                    path: 'card/second',
                    component: _import('card/privatekey/second/second'),
                    name: 'card/second',
                    meta: { title: '二级秘钥', icon: 'admin' }
                },{
                    path: 'card/threeLevel',
                    component: _import('card/privatekey/threeLevel/threeLevel'),
                    name: 'card/threeLevel',
                    meta: { title: '三级秘钥', icon: 'admin' }
                },{
                    path: 'card/levelFour',
                    component: _import('card/privatekey/levelFour/levelFour'),
                    name: 'card/levelFour',
                    meta: { title: '三级秘钥PSAM卡', icon: 'admin' }
                },
            ]
        },
    ]
}]
