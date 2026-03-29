import Mock from "mockjs"

export default [
    {
        url: "/sam/rulesCourse/getPageListByParam",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: Mock.mock({
                    "list|10": [ //生成100条数据 数组
                        {
                            "courseName": "@ctitle(5)", //课程名称*
                            "schoolName": "@ctitle(6)", //学校名称*
                            "termName": '@date("yyyy-yyyy-MM")', //学年学期*
                            "courseTypeName": "@ctitle(2)", //课程分类*
                            "normalNum|1-10": 1, //可排节次
                            "deprecateNum|1-10": 1, //不推荐节次
                            "totalHours|1-10": 1, //总学时
                            "weekHours|1-10": 1, //周学时
                            "priorType|1": ["高", "中", "低"], //优先级别
                            "recommendNum|1-10": 1, //推荐节次
                            "intervalType|1": ["单", "双"], //单双周
                        }
                    ]
                })
            }

        }
    },
    {
        url: "/sam/rulesCourse/addData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    msg: "rulesCourse-addData-success"
                }
            }
        }
    },
    {
        url: "/sam/rulesCourse/updateData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    msg: "rulesCourse-updateData-success"
                }
            }
        }
    },
    {
        url: "/sam/rulesCourse/getDataById",
        type: "post",
        response: config => {
            console.log(config)
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    courseName: "三年级语文上", //课程名称*
                    schoolName: "北京市海淀区实验小学", //学校名称*
                    termName: "2019-2020-1", //学年学期*
                    courseTypeName: "语文",//课程分类*
                    normalNum: "3|4|5", //可排节次
                    deprecateNum: "6", //不推荐节次
                    totalHours: "120", //总学时
                    weekHours: "6", //周学时
                    priorType: "高", //优先级别
                    recommendNum: "1|2", //推荐节次
                    intervalType: "不限" //单双周
                }
            }
        }
    }
]
