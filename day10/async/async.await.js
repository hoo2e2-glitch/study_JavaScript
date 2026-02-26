// 비동기 -> 동기 
// 비동기를 동기로 바꾼것x!, 동기의 흐름으로 바꾼다.
// async await(ES6)
// 함수에서 사용
// https://jsonplaceholder.typicode.com/users

// 통째로 promise
// const getUsers = async () => {
//   const response = await fetch("https://jsonplaceholder.typicode.com/users")
//   const datas = response.json()
//   return datas
//   // console.log(response)
// }


// getUsers()
//   .then(console.log)

// const getTodos = async () => {
//   const response = await fetch("https://jsonplaceholder.typicode.com/todos")
//   const todos = await response.json()
//   const titles = todos.map((todo) => todo.title)
//   return titles
// }

// getTodos()
//   .then((titles) => console.log(titles))

// https://jsonplaceholder.typicode.com/todos

// const getTodos = async () => {
//   const response = await fetch("https://jsonplaceholder.typicode.com/todos")
//   const todos = await response.json()
//   // 완료한 todo를 10개만
//   const completedTodos = todos.filter((todo) => todo.completed).slice(0, 10)
//   return completedTodos
// }

// getTodos()
//   .then(console.log)









