// 두 정수를 더하고 결과값에 10을 더한 값을 반환
// ex) 10, 20 
// 30 + 10
// 40
//callback으로 풀이
const number = (num3, num4, callback) => {
  callback(num3 + num4)
}
const numberPlu = (figure, callback) => {
  callback(figure + 10)
}

 let result = (data) => {
 console.log(data)
 }

number(10, 20, (data) => {
 numberPlu(data, result)
})
//==================================================
//return으로 풀이
const int = (num1, num2 = 0 ) => {
  return (num1 + num2) + 10
}

let result1 = int(10, 20)
console.log(result1)
//===================================================
//callback,return 같이 사용해서 풀이
//어려움
const add = (num5, num6, callback) => {
  callback(num5 + num6)
}
const add2 = (number) => {
 return number + 10
}
 let result2 = (data) => {
 console.log(data)
 }

add(10, 20, (data) => {
  const total = add2(data);
 result2(total)
})

//========================================================
// 두 정수를 더하고 결과값에 10을 더한 값을 반환
// ex) 10, 20 
// 30 + 10
// 40
// const add = (num1, num2, callback) => {
//   return callback(num1 + num2)
// }

// const add10 = (data) => {
//   return data + 10
// }

// let result = add(10, 20, add10)
// console.log(result)