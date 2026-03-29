import Mock from "mockjs"

export default [
    {
        url: "/sam/baseinit/getPageListByParam",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    list: [{
                        schoolName: "北京市海淀区实验小学",
                        parameterName: "LTIME",
                        parameterValue: "08:00-08:45|08:55-09:40|10:00-10:45|10:55-11:40|14:00-14:45|14:55-15:40",
                        parameterDesc: "节次起始时间",
                        id: 1
                    }, {
                        schoolName: "北京市海淀区实验小学",
                        parameterName: "GRADE",
                        parameterValue: "一年级|二年级|三年级|四年级|五年级|六年级",
                        parameterDesc: "年级选项值",
                        id: 2
                    }, {
                        schoolName: "北京市海淀区实验小学",
                        parameterName: "CHBOOKVER",
                        parameterValue: "北京课改|北师大|北京版|人教",
                        parameterDesc: "语文教材版本选项",
                        id: 3
                    },]
                }
            }

        }
    },
    {
        url: "/sam/baseinit/addData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    msg: "baseinit-addData-success"
                }
            }
        }
    },
    {
        url: "/sam/baseinit/updateData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    msg: "baseinit-updateData-success"
                }
            }
        }
    },
    {
        url: "/sam/baseinit/getDataById",
        type: "post",
        response: config => {
            console.log(config)
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    schoolName: "北京市海淀区实验小学",
                    parameterName: "LTIME",
                    parameterValue: "08:00-08:45|08:55-09:40|10:00-10:45|10:55-11:40|14:00-14:45|14:55-15:40",
                    parameterDesc: "节次起始时间",
                    id: 1
                }
            }
        }
    }
]
