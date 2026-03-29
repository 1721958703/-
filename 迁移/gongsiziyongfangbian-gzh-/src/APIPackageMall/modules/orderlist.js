import service from "../service";
export function getOrderList(data) {
  return service({
    url:'/appmall/getOrderList.do',
    method:'post',
    data:data,
  })
}
//例如订单取消、确认收货
export function orderManager(data) {
  return service({
    url:'/appmall/orderManager.do',
    method:'post',
    data:data,
  })
}
//订单详情
export function getOrderInfo(data) {
  return service({
    url:'/appmall/getOrderDetail.do',
    method:'post',
    data:data,
  })
}
