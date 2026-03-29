import Mock from "mockjs"

export default [
    // {
    //     url: "/sam/student/getPageListByParam",
    //     type: "post",
    //     response: config => {
    //         return {
    //             rsCode: 'AAAAAAA',
    //             rsMsg: "success",
    //             data: Mock.mock({
    //                 "list|10": [ //生成10条数据 数组
    //                     {
    //                         "name|+1": "@cname",//随机人名
    //                         "studentNumber|100000000000-999999999999": 100000000000,//随机学号
    //                         "cardType|1-4": 1,//证件类型
    //                         "cardNumber|1000000000000000-9999999999999999": 1000000000000000,//证件号码
    //                         "yearNumber|2000-3000": 2000,//届次
    //                         "gradeId|1-6": 1,//年级
    //                         "classId|1-6": 1,//班级
    //                         "extId|1-4": 1,//学校名称
    //                         "state|1-4": 1,//状态
    //                         "id|+1": 1,//生成id 
    //                         "sex|1": ["男", "女"],//性别
    //                         "birthday|2000-3000": 2000,//出生日期
    //                         "nativePlace": "@ctitle(12)",//籍贯
    //                         "nation": "@ctitle(12)",//民族
    //                         "tel": /^1[385][1-9]\d{8}/,//电话
    //                         "address": '@province' + '@city' + '@county',//地址
    //                         "remarkMsg": "@ctitle(5)",//备注
    //                         "createUser": "创建+@cname",//创建人
    //                         "updateUser": "更新+@cname",//更新人
    //                         "createTime": '创建+@date("yyyy-MM-dd HH:mm:ss")',//创建时间
    //                         "updateTime": '更新+@date("yyyy-MM-dd HH:mm:ss")',//更新时间
    //                         "delState|1": ["0", "1"],//删除状态
    //                         "gradeName": "年级名称+@ctitle(5)",//年级名称
    //                         "className": "班级名称+@ctitle(5)",//班级名称
    //                         "schoolName": "学校名称+@ctitle(5)",//学校名称
    //                     }
    //                 ]
    //             })
    //         }
    //     }
    // },
    // {
    //     url: "/sam/student/addData",
    //     type: "post",
    //     response: config => {
    //         return {
    //             rsCode: 'AAAAAAA',
    //             rsMsg: "success",
    //             data: {
    //                 list: {},
    //                 msg: "addData-success"
    //             },
    //         }
    //     }
    // },
    // {
    //     url: "/sam/student/updateData",
    //     type: "post",
    //     response: config => {
    //         return {
    //             rsCode: 'AAAAAAA',
    //             rsMsg: "success",
    //             data: {
    //                 list: {},
    //                 msg: "updateData-success"
    //             }
    //         }
    //     }
    // },
    // {
    //     url: "/sam/student/getDataById",
    //     type: "post",
    //     response: config => {
    //         return {
    //             rsCode: 'AAAAAAA',
    //             rsMsg: "success",
    //             data: {
    //                 name: "哈哈哈",
    //                 studentNumber: 2018000001011111,
    //                 sex: "男",
    //                 cardType: "居民身份证",
    //                 cardNumber: "110108201103075797",
    //                 nativePlace: "河南省安阳市安阳县",
    //                 yearNumber: "2018",
    //                 gradeId: "三年级",
    //                 classId: "2018届1班",
    //                 extId: "北京市海淀区实验小学",
    //                 state: "转学(转入)",
    //                 id: 111
    //             }
    //         }
    //     }
    // },
    {
        // 根绝值获取select
        url: "/sam/student/getSelect",
        type: "post",
        response: config => {
            // console.log(config)
            if (config.body == "state") {//状态
                return {
                    rsCode: 'AAAAAAA',
                    rsMsg: "success",
                    data: [{
                        name: "入学",
                        id: 1
                    }, {
                        name: "转学（转入）",
                        id: 2
                    }, {
                        name: "退学",
                        id: 3
                    }, {
                        name: "无状态",
                        id: 4
                    },]
                }
            } else if (config.body == "gradeId") {//年级
                return {
                    rsCode: 'AAAAAAA',
                    rsMsg: "success",
                    data: [{
                        name: "一年级",
                        id: 1
                    }, {
                        name: "二年级",
                        id: 2
                    }, {
                        name: "三年级",
                        id: 3
                    }, {
                        name: "四年级",
                        id: 4
                    }, {
                        name: "五年级",
                        id: 5
                    }, {
                        name: "六年级",
                        id: 6
                    },]
                }
            } else if (config.body == "cardType") {//证件类型
                return {
                    rsCode: 'AAAAAAA',
                    rsMsg: "success",
                    data: [
                        {
                            name: "身份证",
                            id: 1,
                        }
                        , {
                            name: "护照",
                            id: 2,
                        }, {
                            name: "暂住证",
                            id: 3,
                        }, {
                            name: "没有证",
                            id: 4,
                        },]
                }
            } else if (config.body == "extId") {//学校名称
                return {
                    rsCode: 'AAAAAAA',
                    rsMsg: "success",
                    data: [{
                        name: "北京市海淀区实验小学",
                        id: 1
                    }, {
                        name: "北京市昌平区实验小学",
                        id: 2
                    }, {
                        name: "北京市朝阳区实验小学",
                        id: 3
                    }, {
                        name: "北京市大兴区实验小学",
                        id: 4
                    },]
                }
            } else if (config.body == "guardian") {//是否监护人
                return {
                    rsCode: 'AAAAAAA',
                    rsMsg: "success",
                    data: [{
                        name: "是",
                        id: 1
                    }, {
                        name: "不是",
                        id: 2
                    }]
                }
            } else if (config.body == "workType") {//职务
                return {
                    rsCode: 'AAAAAAA',
                    rsMsg: "success",
                    data: [{
                        name: "高级教师",
                        id: 1
                    }, {
                        name: "主任",
                        id: 2
                    }, {
                        name: "一级教师",
                        id: 2
                    }, {
                        name: "二级教师",
                        id: 2
                    }]
                }
            }
        }
    },
]