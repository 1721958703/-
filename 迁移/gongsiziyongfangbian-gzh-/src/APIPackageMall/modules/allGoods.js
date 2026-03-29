import service from "../service";
export function getAllGoodsList(data) {
  return service({
    url:'/first',
    method:'post',
    data:data,
  })
}
