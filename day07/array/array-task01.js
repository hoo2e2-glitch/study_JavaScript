// 배열에 1~10까지 넣고 짝수만 출력하기
const arr1 = new Array(10)
for(let i = 0; i < 10; i++){
arr1.push(i + 1)
}

arr1.forEach((data, i, arr) => {
  arr[i] = data % 2
})
console.log(arr1)
