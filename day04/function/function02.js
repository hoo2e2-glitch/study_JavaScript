// 2. 3개를 전달하면 3개를 모두 더해서 반환해주는 함수
//디폴트 파라미터 (defult parameter)
function add(num1, num2 = 0, num3 = 0){
  return num1 + num2 + num3
}

// 함수의 응용
add(20, 30, 40) + 20
console.log(20)
console.log(add(20))
console.log(20, 40, add(20))
add(20, 30, add(40))


//익명함수
// function(){}

//즉시 실행함수
// ()()

//화살표 함수(ES6)
// this 바인딩
// () => {}
// 둘이 같은 뜻, 내용
const printName = (name) => {
  console.log(name)
}

function printName2(name){
  console.log(name)
}


