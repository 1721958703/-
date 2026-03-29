import Mock from "mockjs"

export default [
    {
        url: "/sam/rulesPlan/getPageListByParam",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: Mock.mock({
                    "list|10": [ //生成10条数据 数组
                        {
                            "schoolName": "@ctitle(4)",//学校名称
                            "id|10-50": 10,//生成id 
                            "teacherId": "@ctitle(1)" + "老师", //教师id
                            "telephone|1000000000-8000000000": 1000000000,//联系电话
                            "courseName": "@ctitle(5)",//课程名称
                            "className|1": ["2018届1班", "2018届6班", "2019届1班",],//班级id 
                            "banNum|2019082802-3019082802": 2019082802,//规则批次
                            "banDesc": "@ctitle(7)",//禁排原因
                            "orderNum|1-10": 1,//节次
                            "weekNum|1-10": 1,//周次
                            "week|1-7": "星期" + 1,//星期
                            "termId": '@date("yyyy-yyyy")',//学年学期id
                        }
                    ]
                })
            }
        }
    },
    {
        url: "/sam/rulesPlan/addData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    msg: "addData-success"
                }
            }
        }
    },
    {
        url: "/sam/rulesPlan/updateData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    msg: "updateData-success"
                }
            }
        }
    },
    {
        url: "/sam/rulesPlan/exportData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    msg: "exportData-success"
                }
            }
        }
    },
    {
        url: "/sam/rulesPlan/getDataById",
        type: "get",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    "schoolName": "北京市海淀区实验小学",//学校名称
                    "id": 10,//生成id 
                    "teacherId": "李老师", //教师id
                    "telephone": 1000000000,//联系电话
                    "courseName": "三年级语文上",//课程名称
                    "className": '2018届2班',//班级id 
                    "banNum": 2019082802,//规则批次
                    "banDesc": "校外参观",//禁排原因
                    "orderNum": 1,//节次
                    "weekNum": 1,//周次
                    "week|1-7": "星期1",//星期
                    "termId": '2019-2020-1',//学年学期id
                }
            }
        }
    }
]