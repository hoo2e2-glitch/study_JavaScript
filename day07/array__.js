 //1~20 중 짝수이면서 3의 배수만 배열로 만들기
 const arr = new Array(20)
   .fill(0)
   .map((data,i) => i + 1)
   .filter(n => n % 2 === 0 && n % 3 ===0 )

 console.log(arr)

 //[5, 10, 15, 20, 25] 중 20 이상만 골라서
 // 값을 문자열 "값원" 형태로 변경
 const arr1 = [5, 10, 15, 20, 25].filter(n => n >= 20).map(n => n + "원").join(", ")
 console.log(arr1)

 //30세 이상인 사람의 이름만 배열로 만들기
 const users = [
   { name: "홍길동", age: 20 },
   { name: "이순신", age: 35 },
   { name: "장보고", age: 28 },
   { name: "김영희", age: 42 }
 ].filter(users => users.age >= 30).map(users => users.name)

console.log(users)

// 도시가 "서울"인 사람만 골라서
// 나이가 30 이상인 사람만 다시 골라서
// 그 사람들의 이름만 배열로 만들기
const members = [
  { name: "민수", age: 18, city: "서울" },
  { name: "영희", age: 25, city: "부산" },
  { name: "철수", age: 32, city: "서울" },
  { name: "지영", age: 29, city: "대구" },
  { name: "수진", age: 41, city: "서울" }
].filter(member => member.city === "서울" && member.age >= 30).map(member => member.name)

console.log(members)

// .reduce()
// reduce 뒤에 join x
const arr2 = [1000, 2000, 3000].reduce((arr, curr) => arr + curr, 0) + "원"

// 중복 제거 후 배열로 출력 "apple,banana,orange,apple"
const arr3 = "apple,banana,orange,apple".split(",").filter((data, i, arr) => arr.indexOf(data) === i)
console.log(arr3)
// 아래방법 추천
// 중복제거 = 없을때만 push
// includes : 있냐?
// !includes : 없냐?
const result = "apple,banana,orange,apple"
  .split(",")
  .reduce((acc, curr) => {
    if (!acc.includes(curr)) {
      acc.push(curr);
    }
    return acc;
  }, []);

console.log(result);
// 중복 제거 후 [1, 2, 3, 4, 5] 이렇게 출력
const num = [1, 2, 3, 2, 4, 3, 5, 1]
      .reduce((acc, curr) => {
        if(!acc.includes(curr)){
          acc.push(curr)
        }
        return acc
      },
    [])
console.log(num)


// 아래 배열에 10 미만의 값이 하나라도 있는지 확인
//[12, 15, 9, 20]

const arr4 = [12, 15, 9, 20].some(n => n < 10)
console.log(arr4)

// price가 10,000 이상인 주문만 골라
// price 총합을 구하라
// .reduce()
// const orders = [
//   { id: 1, price: 3000 },
//   { id: 2, price: 12000 },
//   { id: 3, price: 8000 }
// ].filter(order => order.price >= 10000).reduce((acc, curr) => acc + curr.price, 0)

// console.log(orders)

//forEach
let total = 0;

const orders = [
  { id: 1, price: 3000 },
  { id: 2, price: 12000 },
  { id: 3, price: 8000 }
];

orders.forEach(order => {
  if (order.price >= 10000) {
    total += order.price;
  }
});

console.log(total);

let total1 = 0;

const printEven = [1,2,3,4,5]
.forEach(n => {if (n % 2 === 0){
  console.log(n)
}
})
// 다른풀이
const printEven2 = [1,2,3,4,5].forEach(n => n % 2 === 0 && console.log(n));
//
[10, 15, 20, 25].forEach(n => {if (n >= 20){
  console.log(n)
}
})
[10, 15, 20, 25].forEach(n => n >= 20 && console.log(n)) 






