import service from "../service";

export function getGoodsInfo(data) {
  return service({
    url:'/first11',
    method:'post',
    data:data,
  })
}


