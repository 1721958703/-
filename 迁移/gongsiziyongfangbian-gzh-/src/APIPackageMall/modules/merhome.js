import service from "../service";

export function getMerchantProduct(data) {
  return service({
    url:'/appmall/getMerchantProduct.do',
    method:'post',
    data:data,
  })
}

