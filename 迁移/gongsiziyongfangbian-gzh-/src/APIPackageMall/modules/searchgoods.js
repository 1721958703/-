import service from "../service";

export function getProductList(data) {
  return service({
    url:'/appmall/getProductList.do',
    method:'post',
    data:data,
  })
}


export function addCar(data) {
  return service({
    url:'/appmall/carAdd.do',
    method:'post',
    data:data,
  })
}
