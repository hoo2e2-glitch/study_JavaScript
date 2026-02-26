// 어떤 값을 받으면 그 값을 콘솔에 출력해주는 함수

// 함수의 선언
function print(date){
  console.log(date)
}
// 매개변수 : date

// 함수의 사용
print("홍길동")
print("이순신")
print("장보고")

// 성과 이름을 받아서 풀네임을 출력해주는 함수 선언 및 사용
function name(name1, name2){
  console.log(name1 + name2)
}
name("박","하영")


function add(name1, name2){
  return name1, name2
}
console.log(add(35, 30))
console.log(add(37, 31))
console.log(add(85, 30))
console.log(add(15, 50))

// 이름 + "님"을 붙여서 반환해주는 함수
function addNim(name){
  return name + "님"
}

let name = addNim("장발산")
console.log(name)


