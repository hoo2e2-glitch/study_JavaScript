// 메서드

// .length
// 길이, 갯수 알려줌
// [1,2,3].length // 3
// "hello".length // 5

// .split()
// 문자열 -> 배열로 나누기//가위
// "010-1234-5678".split("-")
// ["010", "1234", "5678"] // 출력

// .join()
// 배열 -> 문자열로 붙이기
// ["a", "b", "c"].join("-")
// "a-b-c" // 출력

// .replace()
// 문자열 일부 바꾸기
// "hello world".replace("world", "JS")
// "hello JS" // 출력

//.push()
// 직접접근
// 배열 뒤에 추가// 기능추가//리엑트 노
// arr.push(4)

// .concat()
// 해당값 추가
// 새로운 배열 리턴
// 배열 + 배열 합치기
// [1,2].concat([3,4])
// [1,2,3,4] //출력

// .pop()
// 배열 뒤에서 하나 제거
// arr.pop()

// .unshift()
// 배열 앞에 추가
// arr.unshift(0)

// .shift()
// 배열 앞에서 제거
// arr.shift()

// .slice(start, end)
// 잘라서 새 배열 만들기 (원본유지)
// 끝 인덱스 포함안함
// [1,2,3,4].slice(1,3)
// [2,3] // 출력

// .splice(startTransition, deleteCount, ...insert)
// 중간 삭제/추가(원본변경)
// arr.splice(1,1,"A")

// .sort()reverse()
// 정렬
// [3,1,2].sort()
// [1,2,3] // 출력

// .reverse()
// 순서 뒤집기
// [1,2,3].reverse()
// [3,2,1] // 출력

// .includes(value)
// 값이 있는지 true / false
// [1,2,3].includes(2)
// true // 출력

// .indexOf()
// 값의 위치(없으면 -1)
// [1,2,3].indexOf(3)
// 2 // 출력

// .forEach()
// 배열 전체 반복(출력,로그,실행용)
// 반환 없음, return을 무시함
// 새로운 배열 생성x
// arr.forEach(v => console.log(v))

// .map()//
// 값 바꿔서 새 배열 만들기(수정)
// [1,2,3].map(v => v * 2)
// [2,4,6] // 출력

// .filter()//
// 조건에 맞는 것만 남기기
// [1,2,3,4].filter(v => v % 2 === 0)
// [2,4] // 출력

// .some()
// 하나라도 조건 맞으면 true
// [1,3,5].some(v => v % 2 === 0)
// false // 출력

// .find()
// 조건 맞는 첫 번째 값
// [1,2,3,4].find(v => v > 1)
// 2 // 출력

// .from()
// 배열 만들기
// Array.from("abc")
// ["a","b","c"] // 출력

// .reduce()
// 누적합 계산(합계, 결과 하나)
// [1,2,3].reduce((a, b) => a + b ,0)
// 6 // 출력

// ** split / join -> 문자열 <-> 배열
//    push / pop -> 뒤
//    unshift / shift -> 앞
//    slice -> 복사
//    splice -> 원본 수정
//    map -> 값 변경
//    filter -> 걸러내기
//    reduce -> 하나로 만들기


 const arr = [1, 2, 3]
 console.log(arr.length)

 const arr1 = "a, b, c"
 console.log(arr1.split(", "))

 const arr2 = ["a", "b", "c"]
 console.log(arr2.join(""))

 const arr3 = [1, 2, 3]
 console.log(arr3.concat([4]))

 const arr4 = [1, 2, 3, 4]
 console.log(arr4.pop())

 const arr5 = [10, 20, 30, 40]
 console.log(arr5.slice(1,3))

 const arr6 = new Array(4).fill(0).map((data, i) => i * 2)
 console.log(arr6)

 const arr7 = new Array(4).fill(0).map((data, i) => i).filter(c => c % 2 === 0)
 console.log(arr7)

 const arr8 = new Array(4)
   .fill(0)
   .map((data, i) => i + 1)
   .reduce((acc, curr) => acc + curr, 0)
 console.log(arr8)

 const arr9 = [5, 10, 15]
 const total = arr9.reduce((acc, curr) => acc + curr, 0)
 console.log(total)

const arr10 = "010-1234-5678"
const phone = arr10.split("-")
phone[1] = "****"
const result = phone.join("-")
console.log(result)

const arr11 = new Array(5)
  .fill(0)
  .map((data, i) => i + 1)
  .find(i => i > 3)

console.log(arr11)


//1~10 중 홀수만 골라서 제곱한 배열
const arr12 = new Array(10)
  .fill(0)
  .map((data,i) => i + 1)
  .filter(c => c % 2 !== 0)
  .map(c => c * c )

console.log(arr12)

// const arr13 = "010-9372-3829"
// const arr14 = arr13.split("-")
// const arr15 = arr14.join("")
// console.log(arr15.slice(3))
//체이닝 
const result2 = "010-9372-3829".split("-").join("").slice(3)
console.log(result2)

const arr16 = [3, 6, 9, 12].find(n => n > 10)
console.log(arr16)

const arr17 = [3, 6, 9, 12].some(n => n > 10)
console.log(arr17)





