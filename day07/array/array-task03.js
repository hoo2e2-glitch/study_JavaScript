// // // 1. 1~10까지 누적합 구하기
// const arr = new Array(10).fill(0).map((data,i) => i + 1)
// const sum = arr.reduce((acc, curr) => acc + curr, 0)
// console.log(sum)

// // // 2. 1~50까지 짝수만 배열에 담고 배열안에 값에 3을 곱한값으로 변경 후 출력
//  const arr2 = new Array(50).fill(0).map((data,i) => (i + 1) * 3)
//  const arr21 = arr2.filter((data, i) => i % 2 !== 0 )
//  console.log(arr21)

// // // // 3. 초기값으로 10, 20, 30, 40, 50 값을 넣고 내림차순 정렬하기
// const arr3 = [10, 20, 30, 40, 50]
// arr3.sort((a, b) => b - a)
// console.log(arr3)

//  // 4. 1~10까지 배열에 담고 5보다 크다면 값을 2배로 변경 후 출력하기
//  new Array(10)
//   .fill(0)
//   .map((data, i) => i > 4 ? data * 5 : data)
//   .forEach(data)


// // // 5. 1~30까지 배열에 담고 홀수 값들만 "*" 붙여서 출력하기
// // ex) const arrTask1 = 1*3*5*7*9*11*13...
// const arr5 = new Array(30).fill(0).map((data, i) => i + 1)
// const arr6 = arr5.filter((data, i) => i % 2 === 0 )
// console.log(arr6)
// console.log(arr6.join("*"))

// // // 6. arrTask1에 들어간 *을 제거하고 배열에 담아 기존에 값을 2배로 변경 후 모두 출력하기
// console.log(arr6.split("*"))

// arr7
// console.log(result)


// // 7. 1~20까지 배열에 담고 배열의 든어간 값 중 뒤에서 5개 값만 더해서 출력하기
// const arr8 = new Array(20).fill(0).map((data, i) => i + 1)
// const total = arr8.slice(-5)
// const result1 = total.reduce((acc, curr) => acc + curr, 0)
// console.log(result1)


// 8. 들어간 글자 개수 맞추기
// ex) "abcdrweasdad", "a"
// "a" -> 3개


const word = "abcdrweasdad"
const arr20 = Array.from(word).length.

console.log(arr20)

//=================================================================================

// filter, for, for of, for in, forEach, reduce, map, while, if, switch사용 금지
// 8. 들어간 글자 개수 맞추기
// ex) "abcdrweasdad", "a"
// "a" -> 3개

// .split()

const data = "abcdrweasdad";

const countChar1 = (str, c) => {
  return str.split(c).length - 1
}

console.log(countChar1(data, "a"))

const countChar2 = (str, c) => {
  return str.length - str.replaceAll(c, "").length
}

console.log(countChar2(data, "a"))

const countChar3 = (str, c) => {
  const sortedString = str.split("").sort().join("")
  return sortedString.lastIndexOf(c) - sortedString.indexOf(c) + 1
}

console.log(countChar3(data, "a"))