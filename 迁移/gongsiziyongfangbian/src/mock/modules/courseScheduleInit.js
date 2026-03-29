export default [
    {
        url: "/sam/courseScheduleInit/getPageListByParam",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    list: [
                        {
                            time: "08:00-10:00",
                            id: 1,
                            extId: "学校一",
                            termId: "1",
                            orderNum: "第1节",
                            list: [
                                {
                                    orderNum: "1",
                                    courseDate: "2020-4-14",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    id: 1,
                                    courseName: "语文"
                                },
                                {
                                    orderNum: "1",
                                    courseDate: "2020-4-15",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    id: 2,
                                    courseName: "数学"
                                },
                                {
                                    orderNum: "1",
                                    courseDate: "2020-4-16",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    id: 3,
                                    courseName: "英语"
                                },
                                {
                                    orderNum: "1",
                                    courseDate: "2020-4-17",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    id: 4,
                                    courseName: "体育"
                                },
                                {
                                    orderNum: "1",
                                    courseDate: "2020-4-18",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    id: 5,
                                    courseName: "班会"
                                },
                                // {
                                //     orderNum: "1",
                                //     courseDate: "2020-4-19",
                                //     classroom: "101教室",
                                //     teacherName: "张老师",
                                //     classesName: "1班",
                                //     id: 6,
                                //     courseName: "语文"
                                // },
                                // {
                                //     orderNum: "1",
                                //     courseDate: "2020-4-20",
                                //     classroom: "101教室",
                                //     teacherName: "张老师",
                                //     classesName: "1班",
                                //     id: 7,
                                //     courseName: "语文"
                                // }
                            ]
                        },
                        {
                            time: "10:00-12:00",
                            id: 2,
                            extId: "学校二",
                            termId: "2",
                            orderNum: "第2节",
                            list: [
                                {
                                    orderNum: "2",
                                    courseDate: "2020-4-14",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    id: 8,
                                    courseName: "语文"
                                },
                                {
                                    orderNum: "2",
                                    courseDate: "2020-4-15",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    id: 9,
                                    courseName: "语文"
                                },
                                {
                                    orderNum: "2",
                                    courseDate: "2020-4-16",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    id: 10,
                                    courseName: "语文"
                                },
                                // {
                                //     orderNum: "2",
                                //     courseDate: "2020-4-17",
                                //     classroom: "101教室",
                                //     teacherName: "张老师",
                                //     classesName: "1班",
                                //     id: 11,
                                //     courseName: "语文"
                                // },
                                // {
                                //     orderNum: "2",
                                //     courseDate: "2020-4-18",
                                //     classroom: "101教室",
                                //     teacherName: "张老师",
                                //     classesName: "1班",
                                //     id: 12,
                                //     courseName: "语文"
                                // },
                                {
                                    orderNum: "2",
                                    courseDate: "2020-4-19",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    id: 13,
                                    courseName: "语文"
                                },
                                {
                                    orderNum: "2",
                                    courseDate: "2020-4-20",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    id: 14,
                                    courseName: "语文"
                                }
                            ]
                        },
                        {
                            time: "14:00-17:00",
                            id: 3,
                            extId: "学校三",
                            termId: "3",
                            orderNum: "第3节",
                            list: [
                                // {
                                //     orderNum: "3",
                                //     courseDate: "2020-4-14",
                                //     classroom: "101教室",
                                //     teacherName: "张老师",
                                //     classesName: "1班",
                                //     courseName: "语文"
                                // },
                                // {
                                //     orderNum: "3",
                                //     courseDate: "2020-4-15",
                                //     classroom: "101教室",
                                //     teacherName: "张老师",
                                //     classesName: "1班",
                                //     courseName: "语文"
                                // },
                                {
                                    orderNum: "3",
                                    courseDate: "2020-4-16",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    courseName: ""
                                },
                                {
                                    orderNum: "3",
                                    courseDate: "2020-4-17",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    courseName: ""
                                },
                                {
                                    orderNum: "3",
                                    courseDate: "2020-4-18",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    courseName: ""
                                },
                                {
                                    orderNum: "3",
                                    courseDate: "2020-4-19",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    courseName: "语文"
                                },
                                {
                                    orderNum: "3",
                                    courseDate: "2020-4-20",
                                    classroom: "101教室",
                                    teacherName: "张老师",
                                    classesName: "1班",
                                    courseName: "语文"
                                }
                            ]
                        }
                    ],
                }
            }

        }
    },
    {
        url: "/sam/courseScheduleInit/addData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    msg: "courseScheduleInit-addData-success"
                }
            }
        }
    },
    {
        url: "/sam/courseScheduleInit/updateData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    msg: "courseScheduleInit-updateData-success"
                }
            }
        }
    },
    {
        url: "/sam/courseScheduleInit/getDataById",
        type: "post",
        response: config => {
            console.log(config)
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    name: "哈哈哈",
                    studentNumber: 2018000001011111,
                    sex: "男",
                    cardType: "居民身份证",
                    cardNumber: "110108201103075797",
                    nativePlace: "河南省安阳市安阳县",
                    yearNumber: "2018",
                    gradeId: "三年级",
                    classId: "2018届1班",
                    extId: "北京市海淀区实验小学",
                    state: "转学(转入)",
                    id: 111
                }
            }
        }
    }
]
