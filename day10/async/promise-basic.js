// 콜백함수에 성공,실패 담아주기
const promise = new Promise((resolve, reject) => {
  check = true
  if(check){
    resolve("성공")
  }else{
    reject("실패")
  }
})
// console.log(promise)
// .then() : 성공한 데이터(resolve)를 매개변수로 받는 매서드
// .catch() : 실패한 데이터(reject)를 매개변수로 받는 매서드

let data = "" // 동기
promise // 비동기 -> 동기 : 방법배우기
.then((result) => {
  console.log("then 매서드 실행", result)
  data = result // 동기 = 비동기
})
.catch((err) => {
  console.log("catch 매서드 실행", err)
})

console.log("data 결과: ", data) // 동기