import Mock from "mockjs"

export default [
    {
        url: "/sam/checkMent/getPageListByParam",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: Mock.mock({
                    "list|10": [ //生成10条数据 数组
                        {
                            "weekNum|1-10": 1,//周次
                            "totalCourse|1-100": 1,//总课时
                            "courseName": "@ctitle(4)",//课程名称
                            "className": "@ctitle(5)",//班级名称
                            "schoolName": "@ctitle(6)",//学校名称
                            "termName": '@date("yyyy-yyyy-MM")'//学年学期
                        }
                    ]
                })
            }
        }
    },
    {
        url: "/sam/checkMent/exportData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    msg: "campus-exportData-success"
                }
            }
        }
    },
]
