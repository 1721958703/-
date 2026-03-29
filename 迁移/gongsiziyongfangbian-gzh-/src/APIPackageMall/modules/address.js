import service from "../service";
export function getAddList(data) {
  return service({
    url:'/appmall/custAddressList.do',
    method:'post',
    data:data,
  })
}

export function save(data) {
  return service({
    url:'/appmall/addCustAddress.do',
    method:'post',
    data:data,
  })
}


export function del(data) {
  return service({
    url:'/first',
    method:'post',
    data:data,
  })
}


