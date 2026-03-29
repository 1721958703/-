import service from "../service";

export function getOrderInfo(data) {
  return service({
    url:'/first11',
    method:'post',
    data:data,
  })
}
