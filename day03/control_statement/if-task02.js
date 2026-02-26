// 겨울간식
// 붕어빵먹는부위
//"머리", "몸통", "꼬리"
//머리 : 한입
//몸통 : 중간
//꼬리 : 바삭

let fish
let head = "머리"
let body = "몸통"
let tail = "꼬리"

if(fish === "한입"){
  // console.log(head)
} else if(fish === "중간"){
  // console.log(body)
} else {
  // console.log(tail)
}

console.log
//====================================================================

// 겨울 간식 테스트
// 붕어빵 먹는 부위
// "머리", "몸통", "꼬리"
// 머리: 한입에 먹기 좋아서
// 몸통: 팥부터 먹고 싶어서
// 꼬리: 바삭바삭함이 좋아서

// 이유 출력하기
let part = "꼬리"
let reason = "";

if(part === "머리"){
  reason = "한입에 먹기 좋아서"
}else if(part === "몸통") {
  reason = "팥부터 먹고 싶어서"
}else if(part === "꼬리") {
  reason = "바삭바삭함이 좋아서"
}

console.log(`${part}부터 먹는 이유는 ${reason}`)