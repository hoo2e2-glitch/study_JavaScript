// 1. 이름을 전달하면 이름을 다섯번 출력해주는 함수
// 2. 3개를 전달하면 3개를 모두 더해서 반환해주는 함수
// 3. 성과 이름을 받아서 풀네임을 출력해주는 함수
// 4. 2개를 전달 받아서 큰 값을 비교해서 결과를 반환해주는 함수
// 5. 1개를 전달 받아서 홀수인지 짝수인지 비교해서 결과를 반환해주는 함수

// 1. 이름을 전달하면 이름을 다섯번 출력해주는 함수
function print(name){
  console.log(name)
}
print("아아아")
print("아아아")
print("아아아")
print("아아아")
print("아아아")

// 2. 3개를 전달하면 3개를 모두 더해서 반환해주는 함수
function getPass(num1, num2, num3){
    return num1 + num2 + num3
  }
console.log(getPass(20, 30, 20))

// 3. 성과 이름을 받아서 풀네임을 출력해주는 함수
function name(name3, name4){
  console.log(name3 + name4)
}
name("아", "니니")


// 4. 2개를 전달 받아서 큰 값을 비교해서 결과를 반환해주는 함수
function getBig(a, b){
  if(a > b){
    console.log("크다")
  } else{
    console.log("작다")
  } return a > b 
}

console.log()

// 5. 1개를 전달 받아서 홀수인지 짝수인지 비교해서 결과를 반환해주는 함수
function odd(c){
  if(num % 2 !== 0){
    return
  }
}
console.log()

//==========================================================================

// 1. 이름을 전달하면 이름을 다섯번 출력해주는 함수
// function printNameBy5(name){
//   for(let i = 0; i < 5; i++){
//     console.log(name)
//   }
// }

// printNameBy5("홍길동")


// 2. 3개를 전달하면 3개를 모두 더해서 반환해주는 함수
function add(num1, num2, num3){
  if(num2 === undefined){
    return num1
  }

  if(num3 === undefined){
    return num1 + num2
  }

  return num1 + num2 + num3
}

let total = add(10, 20, 30)
console.log(total)

// 3. 성과 이름을 받아서 풀네임을 출력해주는 함수
function printFullName(lastName, firstName){
  console.log(`${firstName} ${lastName}`)
}

printFullName("홍", "길동")


// 4. 2개를 전달 받아서 큰 값을 비교해서 결과를 반환해주는 함수
function isMax(num1, num2){
  if(num1 === num2){
    return "두 수가 같습니다"
  }else if(num1 > num2){
    return `큰 수: ${num1}`
  }else {
    return `큰 수: ${num2}`
  }
}

let result2 = isMax(10, 20)
console.log(result2)


// 5. 1개를 전달 받아서 홀수인지 짝수인지 비교해서 결과를 반환해주는 함수
function isOddOrEven(num1){
  return num1 % 2 ? "홀수" : "짝수"
}

console.log(typeof(isOddOrEven(10)) === "string")

