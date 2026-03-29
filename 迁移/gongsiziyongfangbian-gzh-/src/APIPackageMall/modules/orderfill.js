import service from "../service";

export function createOrder(data) {
  return service({
    url:'/appmall/createOrder.do',
    method:'post',
    data:data,
  })
}
export function orderPay(data) {
  return service({
    url:'/appmall/orderPay.do',
    method:'post',
    data:data,
  })
}
