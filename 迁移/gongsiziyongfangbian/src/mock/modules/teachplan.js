import Mock from "mockjs"

export default [
    // {
    //     url: "/sam/teachplan/getPageListByParam",
    //     type: "post",
    //     response: config => {
    //         return {
    //             rsCode: 'AAAAAAA',
    //             rsMsg: "success",
    //             data: Mock.mock({
    //                 "list|10": [ //生成10条数据 数组
    //                     {
    //                         "extId": "@ctitle(4)",//学校名称
    //                         "id|10-50": 10,//生成id 
    //                         "teacherId": "@ctitle(1)" + "老师", //教师id
    //                         "deptId|1": ["语文组", "数学组", "英语组", "美术组"],//部门 
    //                         "classId|1": ["2018届1班", "2018届6班", "2019届1班",],//班级id 
    //                         "termId": '@date("yyyy")',//学年学期id
    //                         "courseId|1": ["三年级语文（上册）", "三年级数学（上册）", "三年级英语（上册）", "五年级语文（上册）",],//课程id
    //                         "classtype|1": ["语文", "数学", "英语", "美术"],
    //                         "state|1": ["可用", "不可用"],//状态
    //                         "remarkMsg": "@ctitle(7)"//备注
    //                     }
    //                 ]
    //             })
    //         }
    //     }
    // },
    // {
    //     url: "/sam/teachplan/addData",
    //     type: "post",
    //     response: config => {
    //         return {
    //             rsCode: 'AAAAAAA',
    //             rsMsg: "success",
    //             data: {
    //                 msg: "addData-success"
    //             }
    //         }
    //     }
    // },
    // {
    //     url: "/sam/teachplan/updateData",
    //     type: "post",
    //     response: config => {
    //         return {
    //             rsCode: 'AAAAAAA',
    //             rsMsg: "success",
    //             data: {
    //                 msg: "updateData-success"
    //             }
    //         }
    //     }
    // },
    // {
    //     url: "/sam/teachplan/getDataById",
    //     type: "get",
    //     response: config => {
    //         return {
    //             rsCode: 'AAAAAAA',
    //             rsMsg: "success",
    //             data: {
    //                 state: "可用",
    //                 teacherId: "张老师", //教师id
    //                 deptId: "语文组",//部门
    //                 classtype: "语文",//课程分类
    //                 termId: "2019-2020-1",//学年学期id
    //                 courseId: "三年级语文上",//课程id
    //                 classId: "18",//班级id
    //                 extId: "吉林大学",
    //                 id: 123,
    //             }
    //         }
    //     }
    // }
]