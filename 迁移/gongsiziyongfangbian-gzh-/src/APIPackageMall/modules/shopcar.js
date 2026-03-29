import service from "../service";

export function carManager(data) {
  return service({
    url:'/appmall/carManager.do',
    method:'post',
    data:data,
  })
}

