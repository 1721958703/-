const APP = getApp()

export function fetchApi(url ='', params = {} ,method = 'POST' ) {
  return new Promise((resolve, reject) => {
    wx.request({
      url: url,
      data: params,
      method: method,
      header: {
        'content-type': 'application/json'
      },
      dataType:'json',
      responseType:'text',
      complete: function(res){
        const {data={}} =  res
        resolve(data)
      },
    })
  })
}
