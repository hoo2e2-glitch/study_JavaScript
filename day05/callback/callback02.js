// 성과 이름을 받아서 풀네임을 만들고 풀네임에 님을 붙여서 출력

const printResult = (data) => {
  console.log(data)
}

const makeFullName = (lastName, firstName, callback) => {
  callback(lastName + firstName + "님")
}

makeFullName("임", "수향", printResult)

//다른 풀이 방법
// callback 함수를 2번 사용
// 성과 이름을 받아서 풀네임을 만들고 풀네임에 님을 붙여서 출력
const add = (data1, data2, callback) => {
  callback(data1 + data2)
}

const addNim = (data, callback) => {
  callback(data + "님")
}

const print = (data) => {
  console.log(data)
}

add("홍", "길동", (fullName) => {
  addNim(fullName, (data) => {
    console.log(data)
  })
})
