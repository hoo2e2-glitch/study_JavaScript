1.
// https://jsonplaceholder.typicode.com/todos
// 서버에서 todos 데이터를 받아서
// 첫 번째 todo의 title만 콘솔에 출력해보기

// const getTodos = async () => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/todos")
//   const todos = await res.json()
//   console.log(todos[0].title)
// }
// getTodos()
//=======================================================================
// 2.
// https://jsonplaceholder.typicode.com/todos
// todos 데이터를 요청해서
// 앞에 5개 todo의 title을 콘솔에 출력해보기

// const getTOdos = async () => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/todos")
//   const datas = await res.json()
//   const titles = datas.map((data) => data.title).slice(0, 5)
//   console.log(titles)
// }
//  getTOdos()
// 다른 풀이 방법
// const getTOdos = async () => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/todos")
//   const datas = await res.json()
//     datas
//     .slice(0, 5)
//     .map((data) => data.title)
//     .forEach((title) => console.log(title));
// };

// getTodos();
//=====================================================================
// 3.
// https://jsonplaceholder.typicode.com/todos
// todos 데이터를 요청해서
// completed가 true인 것만 골라서
// 앞에 5개의 title을 콘솔에 출력해보기

//  1. fetch → 서버 요청
//  2. await → 기다림
//  3. json → 배열
//  4. filter → 조건으로 고르기
//  5. slice → 개수 제한
//  6. map → title만 뽑기
//  7. forEach → 출력

const getTodos = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos")
  const todos = await res.json()

  todos
  .filter((todo) => todo.completed === true)
  .slice(0, 5)
  .map((todo) => todo.title) 
  .forEach((title) => console.log(title))
}
getTodos()

