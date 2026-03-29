import Mock from "mockjs"

export default [
    //查询数据列表
    {
        url: "/sam/timeTable/getPageListByParam",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: [
                    {
                        time: "08:00-10:00",
                        orderNum: "第1节",
                        list: [
                            {
                                orderNum: "1",
                                courseDate: "2020-4-14",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "1",
                                courseDate: "2020-4-15",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "1",
                                courseDate: "2020-4-16",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "1",
                                courseDate: "2020-4-17",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "1",
                                courseDate: "2020-4-18",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "1",
                                courseDate: "2020-4-19",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "1",
                                courseDate: "2020-4-20",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            }
                        ]
                    },
                    {
                        time: "10:00-12:00",
                        orderNum: "第2节",
                        list: [
                            {
                                orderNum: "2",
                                courseDate: "2020-4-14",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "2",
                                courseDate: "2020-4-15",
                                classroom: "",
                                teacherName: "",
                                classesName: "",
                                courseName: ""
                            },
                            {
                                orderNum: "2",
                                courseDate: "2020-4-16",
                                classroom: "",
                                teacherName: "",
                                classesName: "",
                                courseName: ""
                            },
                            {
                                orderNum: "2",
                                courseDate: "2020-4-17",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "2",
                                courseDate: "2020-4-18",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "2",
                                courseDate: "2020-4-19",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "2",
                                courseDate: "2020-4-20",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            }
                        ]
                    },
                    {
                        time: "14:00-17:00",
                        orderNum: "第3节",
                        list: [
                            {
                                orderNum: "3",
                                courseDate: "2020-4-14",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "3",
                                courseDate: "2020-4-15",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "3",
                                courseDate: "2020-4-16",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "3",
                                courseDate: "2020-4-17",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
                            },
                            {
                                orderNum: "3",
                                courseDate: "2020-4-18",
                                classroom: "101教室",
                                teacherName: "张老师",
                                classesName: "1班",
                                courseName: "语文"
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
    },
    //导出到excel
    {
        url: "/sam/timeTable/exportData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: "111"
            }
        }
    },
    //获取头部时间、日期
    {
        url: "/sam/timeTable/getDay",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: [{
                    dataTime: "星期",
                    week: "节次\\"
                }, {
                    dataTime: "2019-12-02",
                    week: "星期一"
                }, {
                    dataTime: "2019-12-03",
                    week: "星期二"
                }, {
                    dataTime: "2019-12-04",
                    week: "星期三"
                }, {
                    dataTime: "2019-12-05",
                    week: "星期四"
                }, {
                    dataTime: "2019-12-06",
                    week: "星期五"
                }, {
                    dataTime: "2019-12-07",
                    week: "星期六"
                }, {
                    dataTime: "2019-12-08",
                    week: "星期七"
                },]
            }
        }
    },
    //获取公共时间段
    {
        url: "/sam/timeTableConfig/getPageListByParam",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: [
                    {
                        id: 1,
                        name: "晨读",
                        startTime: "07:00",
                        endTime: "08:00"
                    },
                    {
                        id: 2,
                        name: "午休",
                        startTime: "11:00",
                        endTime: "14:00"
                    }
                ]
            }
        }
    },
    //设置公共时间段
    {
        url: "/timeTableConfig/class/addData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "timeTableConfig-addData-success",
                data: "111"
            }
        }
    },
    //修改公共时间段
    {
        url: "/timeTableConfig/updateData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "timeTableConfig-updateData-success",
                data: "111"
            }
        }
    },
    //根据id获取数据
    {
        url: "/timeTableConfig/getDataById",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "getDataById-addData-success",
                data: {
                    id: 7,
                    extId: "北京海淀幼儿园", //学校名称
                    termId: "12", //学年学期id
                    timePag: "1", //时间段名称
                    startTime: "08:00", //开始时间
                    endTime: "09:00" //结束时间
                }
            }
        }
    },
]