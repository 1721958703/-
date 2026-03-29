import Mock from 'mockjs'
export default [
    // 分页查询数据列表
    {
        url: '/sam/courseScheduleAuto/addData',
        type: 'post',
        response: config => {
            return {
                rsCode: 'AAAAAAA',
                rsMsg: "success",
                data: "courseScheduleAuto/addData"
            }
        }
    },
]