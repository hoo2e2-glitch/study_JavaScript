// 함수 문자열을 뒤집어주는 함수
// reverse

// "abcd" -> "dcba"
const reverse = (str) => {
  // 문자열의 길이
  let result = ""
  for(let i = 0; i < str.length; i++){
    result += str[str.length - i - 1]
  }
  return result
}

let result = reverse("abcd")
console.log(result)

// 가변 매개변수(배열)를 이용해서, 
// 전달 받은 모든 값을 더해서 반환해주는 함수
const sum = (...numbers) => {
  let result = 0
  for(let i = 0; i < numbers.length; i++){
    result += numbers[i]
  }
  return result
}

let result2 = sum(10, 20, 30, 40, 50, 60)
console.log(result2)

