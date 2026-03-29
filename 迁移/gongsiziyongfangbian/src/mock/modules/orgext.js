import Mock from "mockjs"

export default [
    {
        url: "/sam/orgext/updateData",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    msg: "orgext-updateData-success"
                }
            }
        }
    },
    {
        url: "/sam/orgext/getDataById",
        type: "post",
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: {
                    orgId: "",//组织机构
                    orgCode: "400897603",//组织机构代码
                    extName: "北京市海淀区实验小学",//学校名称
                    address: "北京市海淀区西三环北路107号",//地址
                    extProfile: "北京市海淀区实验小学建于1965年，现为一校四址，是北京市海淀区八里庄学区的重点小学。拥有86个教学班，学生4100人，教工230余人。",//学校简介
                    type: "小学",//学校类型
                    postcode: "100048",//邮政编码
                    mails: "hdqsyxx@163.com ",//邮箱
                    tel: "010 - 68415029",//电话
                    website: "http://www.hdsyxx.net",//网址
                    contact: "赵璐玫",//负责人
                    region: "",//行政规划
                    foundingTime: "196506",//建校时间
                    positionX: "116.315689",//经度位置
                    positionY: "39.933721",//维度位置
                    remarkMsg: "",//备注
                    state: "可用",//状态
                    createTime: '1905',//创建时间
                    updateTime: '2222',//更新时间
                    createUser: "张三",//创建人
                    updateUser: "李四",//更新人                    
                    id: 111
                }
            }
        }
    }
]
