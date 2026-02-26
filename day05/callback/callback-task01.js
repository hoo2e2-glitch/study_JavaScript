// 성과 이름을 더한 결과 값을 출력해주는 함수
// 함수 지향형 재사용
const result = (data) => {
  console.log(data)
}
function lastNameFirstname(num1, num2, callback){
  callback(num1 + num2)
}

lastNameFirstname("아", "무개", result)

// 두 정수의 곱셈 결과를 출력
function int(num3, num4, callback){
  callback(num3 * num4)
}

int(20, 5, result)

// 두 정수를 받아서 큰 값의 결과를 출력해주는 콜백함수 로직
// const isMax = (num5, num6, callback) => {
//   let result = 0;
//   if(num5 > num6){
//     result = num5;
//   }else{
//     result = num6;
//   }
//   callback(result)

// }
// isMax(15, 17, result);

// 아래버전이 더 깔끔, 실무에서 많이 사용
const isMax = (num5, num6, callback) => {
  callback(num5 > num6 ? num5 : num6)
}

isMax(15, 17, (result) => {console.log(result)});


