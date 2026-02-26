//객체.메서드()  → this = 객체
//함수()         → this = 없음

class Person { // class : 객체 만드는 틀
  constructor(name, age){ // constructor : 만들 때 자동 실행 
    this.name = name; // this : 만들어진 자기 자신
    this.age = age;
  }
  printIntroduce(){
    console.log(`안녕하세요. 저의 이름은 ${this.name}이고, 나이는 ${this.age}살 입니다.`);
  }
  growUp(){
    this.age += 1;
  }
}

// 변수에 담음
// 여러개 관리 힘듦/ 반복 불가
// const p1 = new Person("kim", 30); // new : 객체 생성
// const p2 = new Person("jung", 75);
const p3 = new Person("lee", 18);


// p1.printIntroduce(); // 메서드 : 객체가 할 수 있는 행동
// p2.printIntroduce();
p3.growUp(); // 나이증가
p3.printIntroduce() // 출력

// 배열에 담아서 이름 출력
const people = [
  new Person("kim", 30),
  new Person("jung", 75),
  new Person("lee", 18)
];


// people.forEach(Person => {
//   console.log(Person.name);
// });

// people.forEach(Person => {
//   if(Person.age >= 30){
//     Person.printIntroduce();
//   }
// });

people.forEach(Person => {
  Person.growUp();
  Person.printIntroduce();
});

// static
// new 없이 사용가능
// 방문자 수, 카운터
class Counter {
  static count = 0;

  static increase() {
    Counter.count++;
  }
}

Counter.increase();
Counter.increase();

console.log(Counter.count);

// 계산기
class Calculator {
  static add(a, b) {
    return a + b;
  }

  static multiply(a, b) {
    return a * b;
  }
}
//return은 “함수가 계산한 결과(값)를 밖으로 가져오기 위해서” 쓴다
//return이 없는 함수는 결과를 다시 사용할 수 없다

const sum = Calculator.add(3, 5);
const total = Calculator.multiply(2, 4);

console.log(sum)
console.log(total)

// 회원 등급 기준
// 기준값 모든 회원이 공유
class Member {
  static LEVEL = {
    BRONZE: 1,
    SILVER: 2,
    GOLD: 3
  };

  constructor(name, level) {
    this.name = name;
    this.level = level;
  }
}
const user = new Member("kim", Member.LEVEL.GOLD);
console.log(user)

// 학교를 다니고 있는 학생의 총 수 구하기
// 학교(School) 클래스 하나 생성
// 필드(학번, 이름, 나이)

// 3명의 학생 객체화 후 static 필드의 학생 수 출력

class School {

  static count = 0; // 전체가 공유하는 값
  
  constructor(id, name, age){
    this.id = id
    this.name = name
    this.age = age
    School.count++ // class를 넣어준다
  }
}
// 객체화 안함..
const students = [
  new School(2, "kim", 25),
  new School(1, "park", 20),
  new School(4, "lee", 27)
]

console.log(School.count)

// 학생의 클래스를 만들고
// 수학, 국어, 영어 점수를 입력 받아 학생의 총점과 평균을 출력하시오.

class learner{

  constructor(name, math, korean, eng){
  this.name = name
  this.math = math
  this.korean = korean
  this.eng = eng  
}
  getTotal(){
    return this.math + this.korean + this.eng
  }

  getAver(){
    return this.getTotal() / 3
  }

  printScore(){
    console.log(`${this.name}님의 총점은 ${this.getTotal()}점 이고, 평균은${this.getAver()}점 입니다.`);
  }
}


const s1 =new learner("요",30, 70, 50)
const s2 =new learner("야",60, 80, 55)
const s3 =new learner("용",77, 99, 32)

s1.printScore();
s2.printScore();
s3.printScore();

// 은행(Bank) 클래스가 존재한다. 
// 회원(Member)들에게 관리비를 5만원 가져가야하는 경우
// 1. 회원이 가진 돈에서 5만원을 빼야한다.
// 2. 은행에 5만원을 추가해야한다.

class Bank {

  static balance = 0;

  collectfee(member){
    member.money -= 50000
    Bank.balance += 50000
  }
}

class MemBer {
  constructor(name, money){
    this.name = name
    this.money = money
  }
}

const hana = new Bank();

const m1 = new MemBer("김", 300000)
const m2 = new MemBer("양", 40000)

hana.collectfee(m1) // 관리비 걷기
hana.collectfee(m2)

console.log(m1.money)
console.log(Bank.balance)


// Airbnb
// trip() 
// 메서드를 이용하면 회원의 70만원을 차감하고 마일리지를 쌓는다.
// 회원의 등급rank은 브론즈(1%), 실버(3%), 골드(5%), 플래티넘은(10%)

// Member
// 회원은 마일리지를 갖는다.

class Airbnb {
  
  static RANK = {
    BRONZE: 1,
    SILVER: 2,
    GOLD: 3
  };

}

class MembeR {

  constructor(){
    
  }
}