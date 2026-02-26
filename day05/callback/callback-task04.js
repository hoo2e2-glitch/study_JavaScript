// 1. 문자열을 받아서 반대로 순서를 바꾸고 출력 
// "이효리"
// const String = (word1, word2, callback) => {
//   callback(word1 + word2);
// }
// return 이용
// const reverse = (word) => {
//   let result = "";
//   for(let i = 0; i < word.length; i++){
//     result += word[word.length - i - 1]
//   }
//   return result
// }

// let result = reverse("이효리")
// console.log(result)
//=====================================
//callback 이용
const reverse = (word, callback) => {
  let result = "";
  for(let i = 0; i < word.length; i++){
    result += word[word.length - i - 1]
  }
  callback(result)
}

reverse("이효리", (result) => 
  {console.log(result);
  })


// 2. 사용자가 입력한 값까지 누적 합한 후 결과값에 5를 곱하고 반환
// 10, 20
// 30 * 5
// 150
const add = (num1, num2, callback) => {
  callback(num1 + num2);
}
const add2 = (number,callback) => {
  callback(number * 5);
}

let result2 = (data) => {
 console.log(data);
}

add(10, 20, (data) =>{
  add2(data, result2);
})

//return,callback 다 사용한 풀이방법
const sum = (count, callback) => {
  let total = 0;
  for(let i = 0; i < count; i++){
    let num = i + 1;
    total += num
  }
  return callback(total)
}

const multipleBy5 = (data, callback) => {
  return callback(data * 5)
}

const multipleBy2 = (data) => {
  return data * 2
}

// 결과 값에 * 2
let result = sum(10, (total) => {
  return multipleBy5(total, multipleBy2)
})
console.log(result)

