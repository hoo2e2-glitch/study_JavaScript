
https://jsonplaceholder.typicode.com/posts
// 서버로 데이터 요청 후 post 데이터 중 body 데이터로 바꿔서 출력

fetch("https://jsonplaceholder.typicode.com/posts") //요청
// 응답 : promise // 비동기
.then((response) => response.json()) // // json -> js
.then((posts) => posts.map((posts) => posts.body))