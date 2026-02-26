// fetch API
// 내장 API
// 서버로부터 데이터를 요청하는 함수 = 결과값 : JSON
// https://jsonplaceholder.typicode.com/users : JSON 들고오기

// 비동기 : 패치의 리턴타입이
// fetch("https://jsonplaceholder.typicode.com/users")

// panding 상태
// const data = fetch("https://jsonplaceholder.typicode.com/users")


// Response의 매서드
// .json() : Response 객체에서 json 데이터를 JS 언어로 parse하는 메서드

// data
// .then((response) => response.json()) // Response<promise> -> promise 
// .then((data) => console.log(data))


// https://jsonplaceholder.typicode.com/todos
// 1. 요청(fetch)


// promise 객체
fetch("https://jsonplaceholder.typicode.com/todos")
  .then((response) => response.json()) 
// 배열안의 객체로 변경
  .then((todos) => todos.map((todo) => todo.title))
//
  .then((titles) => console.log(titles))
  .catch(console.error)





