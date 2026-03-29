import service from "../service";

export function refund(data) {
  return service({
    url:'/appmall/orderRefund.do',
    method:'post',
    data:data,
  })
}
