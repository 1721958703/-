//路由跳转默认值
function assignment(formInline, params) {
    if (JSON.stringify(params) == "{}") {
        for (var l in formInline) {
            formInline[l] = ""
        }
    } else {
        for (var i in formInline) {
            // console.log(i)
            for (var j in params) {
                if (i == j) {
                    formInline[i] = params[j];
                }
            }
        }
    }
}

export {
    assignment
}