import Mock from "mockjs"

export default [
    {
        url: "/sam/teacherRules/getPageListByParam",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: Mock.mock({
                    "list|10": [ //生成10条数据 数组
                        {
                            "schoolName": "@ctitle(6)",//学校名称
                            "teacherName": "@ctitle(3)",//教师名称
                            "termName": "@ctitle(5)",//学年学期
                            "teacherNumber|1000000-2000000": 1000000,//教师工号
                            "sex|1": ["男", "女"],//性别
                            "termId": '@date("yyyy-yyyy-MM")',//学年学期
                            "cardType": "@ctitle(4)111",//证件类型
                            "deptId": "@ctitle(2)",//部门
                            "cardNumber|100000000000-999999999999": 100000000000,//证件编码
                            "deptName": "@ctitle(2)",//部门
                            "amLimit|1-10": 1,//上午限次
                            "pmLimit|1-10": 1,//下午限次
                            "dayLimit|1-10": 1,//全天限次
                            "totalLimit|1-10": 1,//累计限次
                        }
                    ]
                })
            }

        }
    },
    {
        url: "/sam/teacherRules/addData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    msg: "teacherRules-addData-success"
                }
            }
        }
    },
    {
        url: "/sam/teacherRules/updateData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    msg: "teacherRules-updateData-success"
                }
            }
        }
    },
    {
        url: "/sam/teacherRules/getDataById",
        type: "post",
        response: config => {
            console.log(config)
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    schoolName: "北京市海淀区实验小学", //学校名称
                    termId: "2019-2020-1", //学年学期id
                    cardType: "居民身份证", //证件类型
                    cardNumber: "110101198006108594", //证件号码
                    workNumber: "8976030001", //工号
                    name: "张老师", //姓名
                    deptId: "语文组", //部门
                    amLimit: "2", //上午限次
                    pmLimit: "3", //下午限次
                    dayLimit: "5", //全天限次
                    tatalLimit: "6" //累计限次
                }
            }
        }
    }
]
