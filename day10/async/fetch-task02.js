// https://jsonplaceholder.typicode.com/todos
// 1. todos데이터를 요청 후 값으로 가져온 데이터를 제목: title로 변경 후 출력
// ex) 
// 제목: title1~
// 제목: title2~
// 제목: title3~

const getTodos = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos")
  const todos = await response.json()
  const titles = await todos.map((todos) => `제목: ${todos.title}`)
  console.log(titles)
}
getTodos()


// // https://jsonplaceholder.typicode.com/comments
// // 2. comments데이터를 요청 후 값으로 가져온 데이터 중 email의 아이디만 변경 후 출력
// // ex) Eliseo@gardner.biz -> Eliseo

  // const getComments = async () => {
  //  const res = await fetch("https://jsonplaceholder.typicode.com/comments")
  //  const comments = await res.json()
  //  const emails = comments.map((comment) => comment.email).split("@"[0])
  //  console.log(emails)
  // }

// // getComments()


//  // https://jsonplaceholder.typicode.com/comments
//  // 3.  comments데이터를 요청 후 값으로 가져온 데이터 중 name을 뒤집어서 가져온 후 출력
  const getComments = async () => {
   const res = await fetch("https://jsonplaceholder.typicode.com/comments")
   const comments = await res.json()
   const names = await comments.map((comment) => comment.name.split("").reverse("").join(""))
   console.log(names)
  }

getComments()

