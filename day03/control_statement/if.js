//if문
// if(조건식){}
// 지각, 결석,병결

//삼항 : 조건식이 1개일때 - 값을처리할때
//if ~ else : 조건식이 여러개일때

// let attendance = "지각"


// if(attendance === "지각"){
//   console.log("지각생")
// }
// if(attendance === "지각"){
//   console.log("지각")
// }

// let rain = "비"
// if(rain === "비"){
//   console.log("우산")
// }

// if(rain === "비"){
//   console.log("우산")
// } else {
//   console.log("젖어요")
// }

const age = 40
// if(age > 18){
//   console.log("성인")
// }

// if(age > 18){
//   console.log("성인")
// } else {
//   console.log("미셩년자")
// }

if(age > 15){
  console.log("성인")
} else if(age >= 40){
  console.log("중반")
  } else {
    console.log("미성년자")
  }
  




// // if ~ else
// // 조건식이 1개이면서, 비지니스 로직을 작성할 때 사용
// if(attendance === "지각"){
//   console.log("지각싫어요")
// } else {
//   console.log("정상출결")
// }

// // if ~ else if ~ else
// // 다중 조건식일 때
// // 조건식에 맞는 1개의 로직만 실행된다
// if(attendance === "지각"){
//   console.log("지각싫어요")
// } else if(attendance === "병결") {
//   // attendance ==! "지각" 
//   console.log("노아픔")
// } else if(attendance === "잠수") {
//   console.log("연락소중")
// } else {

//   // 위에 모든 조건식을 만족하지 않을때
//   console.log("정상출결")
// }


