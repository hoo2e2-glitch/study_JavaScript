// * 모든 값을 변수로 선언

// 1번 문제
// 1. 키, 나이를 입력
// 2. 놀이공원에서 어린이 놀이기구 탑승 여부 확인하기
// 3. 130cm 이하 그리고 성인은 탑승 불가
// 4. 나머지는 탑승 가능
// 사람의 정보에 따라 탑승 여부를 출력하기

// const high = "130cm";
// const age = 12;
// const highLim = high <= 130 ? "탑승가능" : "탑승불가"; //탑승불가
// const ageLim = age > 20 ? "탑승가능" : "탑승불가"; // 탑승가능
// const total = highLim && ageLim;

// const personHi = "170cm";
// const personAge = 35;
// const info = "[" + personHi + "], [" + personAge + "]";

// const totalResult = total && info ? "탑승가능" : "탑승불가";
// const result = "놀이기구 탑승여부 확인\n키 130cm 이하일 경우[" + highLim + "]\n성인: [" + ageLim + "]\n그외: [" + totalResult + "]";

// console.log(result);


// 2번 문제
// 1. 주차 시간, 요일 여부 입력(월, 화, 수, 목, 금, 토, 일)
// 2. 기본 주차 요금은 시간당 1,000원
// 3. 주말이면 총 요금의 20% 추가 요금이 붙는다
// 4. 이용 시간이 5시간 초과이면 총 요금에서 10% 할인
// 5. 최종 요금을 계산
// 최종 주차 요금 출력하기

const parktime = 5;//이용시간
const weekday = "월, 화, 수, 목, 금";
const weekend = "토, 일";
const hour = 1;
const hourcost = 1000;
const weekendCost = hourcost * hour;//요금계산법;

const weekendSale = hourcost * 20/100;//주말추가요금 
const totalCost = hour * hourcost
const usetime = parktime > 0 && totalCost*10/100; //할인금액

//주말 5시간이용 했을때 최종요금 계산

 const cost = (parktime * hourcost) + weekendSale // 최종요금
 const result1 = "[이용안내]\n기본주차요금 : 시간당 1000원\n주말추가요금 : 기본요금 + 추가 20%\n5시간 초과 시 10%할인\n이용시간[" + parktime + "]\n이용요금[" + cost + "]";
 
 console.log(result)
//====================================================================================================

 // * 모든 값을 변수로 선언

// 1번 문제
// 1. 키, 나이를 입력
const name = "홍길동"
const age = 15
const height = 120

// 2. 놀이공원에서 어린이 놀이기구 탑승 여부 확인하기
// 3. 130cm 이하만 탑승가능 그리고 성인은 탑승 불가
const isHeightPass = height <= 130
const isAdultPass = age <= 19
const pass = isHeightPass && isAdultPass

// 4. 나머지는 탑승 가능
const result = pass ? "탑승 가능" : "탑승 불가"
// 사람의 정보에 따라 탑승 여부를 출력하기
// console.log(result)


// 2번 문제
// 1. 주차 시간, 요일 여부 입력(월, 화, 수, 목, 금, 토, 일)
const day = "목"
const isWeekend = day === "토" || day === "일"
const hours = 7
const isOverFiveHours = hours > 5

// 2. 기본 주차 요금은 시간당 1,000원
const pay = 1000
let total = hours * pay

// 3. 주말이면 총 요금의 20% 추가 요금이 붙는다
isWeekend && (total *= 1.2)

// 4. 이용 시간이 5시간 초과이면 총 요금에서 10% 할인
isOverFiveHours && (total *= 0.9)

// 5. 최종 요금을 계산
// 최종 주차 요금 출력하기
console.log(total)





