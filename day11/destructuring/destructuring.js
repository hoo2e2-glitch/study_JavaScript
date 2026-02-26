// Destructuring(구조 분해 할당)
// 객체에서 꺼낼 때 {}
// 배열에서 꺼낼 때 []
// 필요한 것만 바로 꺼낸다
// 화살표 함수 + {} = return 필요

//자료구조 : 변수 + 알고리즘

// const arr1 = Array.of(1, 2, 3, 4)
// const arr2 = new Array(4).fill(0).map((_, i) => i + 1)

// const [one, two, three, four] = arr1
// console.log(one)
// console.log(arr1[0])
// console.log(two)
// console.log(arr1[1])
// console.log(three)
// console.log(arr1[2])
// console.log(four)
// console.log(arr1[3])

 const user = {
   name: "홍길동",
   age: 20,
   address: "서울시 강남",
   hoobies: {
     one: "코딩",
     two: "객체지향코딩",
     three: "함수지향형코딩"
   }
 }

// const{name, age, address, hoobies} = user
// const{one, two, three} = hoobies

// console.log(name)
// console.log(hoobies)
// console.log(three)

// 매개변수!
// 유저의 정보를 받으면 유저의 이름을 출력해주는 함수
// const printUserName = ({name}) => {
//    console.log(name)
// }

// 유저의 정보를 받으면 유저의 나이을 출력해주는 함수
// const printUserAge1 = ({age}) => {return console.log(age)}
// const printUserAge2 = ({age}) => console.log(age)
// const printUserAge3 = {age} => console.log() // 권장하지 않는 방법
// printUserAge2(user)


// fetch()
// https://jsonplaceholder.typicode.com/users
const getUsers = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users")
  const users = await response.json()
  users.forEach(({name, email, phone}) => {
    console.log("name", name)
    console.log("email", email)
    console.log("phone", phone)
  }) 
}

getUsers()





