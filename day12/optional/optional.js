// ??, ?.
// 옵셔널(optional)
// 데이터가 없거나 오류가 발생할 수 있는 코드를 오류를 발생시키지 않고 안전하게 접근하는 문법

// 초기값을 넣어주기 위한 문법
const name = ""
const bookName = name || "동화책"
console.log(bookName)

// 데이터가 없을때 넣는 문법
const bookName2 = name ?? "소설책"
console.log(bookName2)


// ?. optional chaining
const movie1 = {
  name: "아바타3",
  detail: {
    price: 50000,
    date: '2025-12-01'

  }
}

console.log(movie1.detail.title.repalce(" ",""))

// 화면의 값을 출력할 때 
// 첫번째 코드는 오류
console.log(movie1.detail.title)
// 두번째 코드는 오류나지 않는다
console.log(movie1.detail?.title)