import Mock from "mockjs"

export default [
    // {
    //     url: "/sam/campus/getPageListByParam",
    //     type: "post",
    //     response: config => {
    //         return {
    //             rsCode: 'AAAAAAA',
    //             rsMsg: "success",
    //             data: Mock.mock({
    //                 "list|10": [ //生成10条数据 数组
    //                     {
    //                         "campusName": "@ctitle(4)",//校区名称
    //                         "contact": "@ctitle(3)",//负责人
    //                         "tel": /^1[385][1-9]\d{8}/,//联系电话
    //                         "address": "@ctitle(5)",//地址
    //                         "postcode|100000000000-999999999999": 100000000000,//邮政编码
    //                         "remarkMsg": "@ctitle(6)",//备注信息
    //                         "createTime": '创建+@date("yyyy-MM-dd HH:mm:ss")',//创建时间
    //                         "updateTime": '更新+@date("yyyy-MM-dd HH:mm:ss")',//更新时间
    //                         "createUser": "创建+@cname",//创建人
    //                         "updateUser": "更新+@cname",//更新人
    //                         "state|1": ["可用", "不可用"],//状态
    //                         "id|+1": 1,//生成id 
    //                         "extId|1-4": 1,//学校名称
    //                     }
    //                 ]
    //             })
    //         }

    //     }
    // },
    // {
    //     url: "/sam/campus/addData",
    //     type: "post",
    //     response: config => {
    //         return {
    //             rsCode: 'AAAAAAA',
    //             rsMsg: "success",
    //             data: {
    //                 msg: "campus-addData-success"
    //             }
    //         }
    //     }
    // },
    // {
    //     url: "/sam/campus/updateData",
    //     type: "post",
    //     response: config => {
    //         return {
    //             rsCode: 'AAAAAAA',
    //             rsMsg: "success",
    //             data: {
    //                 msg: "campus-updateData-success"
    //             }
    //         }
    //     }
    // },
    // {
    //     url: "/sam/campus/getDataById",
    //     type: "post",
    //     response: config => {
    //         console.log(config)
    //         return {
    //             rsCode: 'AAAAAAA',
    //             rsMsg: "success",
    //             data: {
    //                 campusName: "花园村校区",
    //                 contact: "张三",
    //                 tel: "1888888888",
    //                 postcode: "110108201103075797",
    //                 address: "北京市海淀区",
    //                 extId: "北京市海淀区实验小学",
    //                 remarkMsg: "的的Ｄ的的的的的的的的的的",
    //                 id: 1,
    //                 state: "可用"
    //             }
    //         }
    //     }
    // }
]
