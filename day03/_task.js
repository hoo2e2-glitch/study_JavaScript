// //짝수 홀수

// // const num = 7;

// // if(num % 2 === 0){
// //   console.log("짝수")
// // } else{
// //   console.log("홀수")
// // }

// // const money = 12000;
// // const isVip = money >= 15000;
// // const isNormal = money >= 10000;

// // if(isVip){
// //   console.log("vip");
// // } else if(isNormal){
// //   console.log("일반");
// // } else {
// //   console.log("부족");
// // }

// // const money = 12000;

// // if(money >= 15000){
// //   console.log("vip");
// // } else if(money >= 10000){
// //   console.log("일반");
// // } else {
// //    console.log("부족");
// // }

// //1번문제
// // const score = 72;
// // const isHomeworkDone = true;

// // const gradeA  = score >= 90 && isHomeworkDone;
// // const gradeB  = score >=70 && isHomeworkDone;

// // if(gradeA) {
// //   console.log("A+ 합격");
// // } else if(gradeB){
// //   console.log("B 합격");
// // } else{
// //   console.log("불합격")
// // }

// //2번문제
// // const age = 19;
// // const hasID = true;

// // if(age >= 20 && hasID) {
// //   console.log("입장가능");
// // } else if(age >= 20 && !hasID){
// //   console.log("신분증 필요");
// // } else{
// //   console.log("미성년자 출입불가")
// // }


// // 1부터 10까지 숫자 출력
// //1부터 10까지 짝수만 출력
// // for(let i = 0; i < 10; i++){
// //   let num = i + 1;
// //   console.log(num)
// // }
// // console.log(i % 2 === 0)

// // for(let i = 0; i < 10; i++){ 
// //   console.log(i + 1) 
// // }
// // for(let i = 0; i < 10; i++){ 
// //   let num = i + 1;
// //   if(num % 2 === 0){
// //     console.log(num, "짝수") 
// //   } else {
// //     console.log(num, "홀수") 
// //   }
// // }

// //1번문제
// //1~20까지 숫자 중에 3의 배수 출력
// for(let i = 0; i < 20; i++){
//   let num = i + 1;
//   if(num % 3 === 0){
//     console.log(num);
//   }
// }
// //2번문제
// //1~10까지 숫자중 짝수만 더한 합 출력
// // let sum = "" // 문자열연결,나열
// let sum = 0; // 합
// for(let i = 0; i < 10; i++){
//     let number = i + 1;
//     if(number % 2 ===0){
//       sum += number;
//     }
// }
// console.log(sum);

// //3번문제
// // 1~50까지 숫자중 7의 배수 몇개인지 출력
// let count = 0 // 개수 세기
// for(let i = 0; i < 50; i++){
//     let numbers = i + 1;
//     if(numbers % 7 === 0){
//       count++
//     }
//   }
//   console.log(count)

// // 홀수만 출력
// for(let i = 0; i < 10; i++){
//   let num = i + 1;
//   if(num % 2 === 0)
//     continue;
//   console.log(num)
// }
  
// // 1~20 7의배수는 건너뛰고 15를 만나면 종료
// for(let i = 0; i < 20; i++){
//   let num = i + 1;
//   if(num % 7 === 0)
//     continue;
//   if(num === 15)
//     break;
//   console.log(num)
// }

// //1~10 3배수 건너뛰기 나머지숫자출력
// for(let i = 0; i < 10; i++){
//   let num = i + 1;
//   if(num % 3 === 0)
//     continue;
//   console.log(num)
// }

// // 1부터 10까지 출력하기
// for(let i = 0; i < 10; i++){
//   let num = i + 1;
//   console.log(num)
// }
// // 이름을 5번 출력하기
// for(let i = 0; i < 5; i++){
//   console.log("홍길동")
// }

// // 1번 문제: 1~100까지 짝수만 출력해보기
// for(let i = 0; i < 100; i++){
//   let num = i + 1;
//   if(num % 2 === 0)
//   console.log(num)
// }
// // 2번 문제: 0~9까지 반복 후 "12345678910" 출력하기
// // let sum = "" // 문자열연결,나열
// let list = ""; 
// for(let i = 0; i < 10; i++){
//     list += (i + 1);
// }
// console.log(list);
// // 3번 문제: 1~10까지 반복후 i값이 홀수면 "홀수", 짝수만 "짝수" 출력하기
// let text = "";
// for(let i = 0; i < 10; i++){
//   let num = i + 1;
//   if(num % 2 === 1){
//     console.log("홀수")
// }else{
//     console.log("짝수")
//   }
// }
// // 4번 문제: 1~20까지 중 3의 배수 출력하기
// for(let i = 0; i < 20; i++){
//     let num = i + 1;
//     if(num % 3 === 0)
//       console.log(num)
// }
// // 5번 문제: 1~100까지 누적합 구하기 {}활용
// let sum = 0; // 합
// for(let i = 0; i < 100; i++){
//     let number = i + 1;
//       sum += number;
// }
// console.log(sum);
// // 6번 문제: 1~100까지 홀수만 모두 더해서 출력
// let sum = 0;
// for(let i = 0; i < 100; i++){
//   let num = i + 1;
//   if(num % 2 === 1) // if(num % 2 !== 0)
//     sum += num;
// }
// console.log(sum)
// // 7번 문제: 1~77까지 수 중 홀수의 개수 구하기
// let count = 0;
// for(let i = 0; i < 77; i++){
//   let num = i + 1;
//   if(num % 2 !== 0)
//     count++
// }
// console.log(count)

// 심화 문제
// 1번 문제: 0~10까지 5만 빼고 출력
for(let i = 0; i <= 10; i++){
  if(i === 5){
    continue;
  }
  console.log(i)
}

// 2번 문제: "012340123401234"
let word = "";
for(let i = 0; i < 15; i++){
  word += i % 5;
  }
  console.log(word)

// 3번 문제: 1~10까지 제곱값 구하기
for(let i = 0; i < 10; i++){
  let num = i * i;
  console.log(num)
}

// 4번 문제: 1~100까지 7의 배수의 개수 세기
let count = 0;
for(let i = 1; i < 100; i++){
  // let num = i + 1;
  if(i % 7 === 0){
    count++;
  }
}
console.log(count)
// 5번 문제: 1~5까지 반복후 아래 결과 만들기 
// false, true, false, true, false
for(let i = 0; i < 5; i++){
  if(i % 2 === 0){
    console.log(false)
  } else{
    console.log(true)
  }
}
// 6번 문제 1~5까지 반복후 아래 결과 만들기
// "00001"
let result = "";
for(let i = 0; i < 5; i++){
  if(i === 4){
    result += "1";
  }else{
    result += "0";
  }
}
console.log(result)
// 7번 문제: 1~20중 10~15를 제외하고 출력하기
for(let i = 0; i < 20; i++){
  let num = i + 1;
  if(num >= 10 && num <= 15)
    continue;
  console.log(num)
}
// 8번 문제: 1~100까지 홀수만 더한 값과, 짝수만 더한 값의 차를 구하여 출력하기
let even = 0;
let odd = 0;
for(let i = 0; i < 100; i++){
  let num = i + 1;
  if(num % 2 === 0){
    even += num;
  }else{
    odd += num;
  }
}
console.log(even - odd)
// 1. 10 ~ 1까지 출력하기
for(let i = 10; i >= 0; i--){
  let num = i + 1
  console.log(num)
}
for(let i = 10; i >= 1; i++){
  console.log(i)
}
// 1~n까지 모든 합구하기
let n = 10;
let sum = 0;
for(let i = 0; i < n; i++){
  let num = i + 1;
  sum += num;
}
console.log(sum)

// i : 반복횟수를 세는 숫자
// num1 : 실제 우리가 계산하고 싶은 숫자

//짝수의 합
let n1 = 15;
let sum1 = 0;
for(let i = 0; i < n1; i++){
  let num1 = i + 1;
  if(num1 % 2 === 0){
    sum1 += num1
  }
}
console.log(sum1)


// 구구단
// 이중 for문 2단 ~ 9단 구구단 만들기