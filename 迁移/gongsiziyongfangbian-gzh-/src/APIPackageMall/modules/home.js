import service from "../service";

//获取轮播图
export function slideshow(data) {
  return service({
    url:'/appmall/slideshow.do',
    method:'post',
    data:data,
  })
}

export function mainProductQuery(data) {
  return service({
    url:'/appmall/mainProductQuery.do',
    method:'post',
    data:data,
  })
}
