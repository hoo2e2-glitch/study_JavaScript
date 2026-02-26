// 회사에 회사원이 3명 존재한다.
// 회사원1
// 이름: 홍길동
// 나이: 20
// 직책: 사원
// 월급: 2_000_000

// 회사원2
// 이름: 이순신
// 나이: 30
// 직책: 대리
// 월급: 2_500_000

// 회사원3
// 이름: 장보고
// 나이: 25
// 직책: 사원
// 월급: 2_100_000

// 프로토타입, 객체 실습
// 회사의 연봉 협상
// 회사의 deal 메서드를 사용하면,
// 각자 회사원마다 월급을 10%로씩 증가시켜준다.
// 월급이 10% 증가한 회사원의 이름과 월급을 출력하시오.

function User(name, age, rank, point){
  this.name = name
  this.age = age
  this.rank = rank
  this.point = point
}
this.printPoint = () => {
  console.log(this.point)
}
function Company(){
}

const user1 = new User("홍길동", 20, "사원", 2_000_000)
const user2 = new User("이순신", 30, "대리", 2_500_000)
const user3 = new User("장보고", 25, "사원", 2_100_000)



const company = new Company()
company.user1 = user1
company.user2 = user2
company.user3 = user3



// 회사에 회사원이 3명 존재한다.
// 회사원1
// 이름: 홍길동
// 나이: 20
// 직책: 사원
// 월급: 2_000_000

// 회사원2
// 이름: 이순신
// 나이: 30
// 직책: 대리
// 월급: 2_500_000

// 회사원3
// 이름: 장보고
// 나이: 25
// 직책: 사원
// 월급: 2_100_000
// 추상화
function Employee(name, age, position, pay){
  this.name = name
  this.age = age
  this.position = position
  this.pay = pay
}

function Company(){
  this.deal = (employee) => {
    employee.pay *= 1.1
  }
}

const koreaIt = new Company() 
// 객체화
const hong = new Employee("홍길동", 20, "사원", 2_000_000)
const lee = new Employee("홍길동", 30, "대리", 2_500_000)
const jang = new Employee("홍길동", 25, "사원", 2_100_000)

koreaIt.hong = hong
koreaIt.lee = lee
koreaIt.jang = jang

// 프로토타입, 객체 실습
// 회사의 연봉 협상
// 회사의 deal 메서드를 사용하면,
// 각자 회사원마다 월급을 10%로씩 증가시켜준다.
// 월급이 10% 증가한 회사원의 이름과 월급을 출력하시오.
for(let key in koreaIt){
  const employee = koreaIt[key]
  if(typeof(employee) === "object"){
    // 월급 인상
    koreaIt.deal(employee)
    console.log(`이름: ${employee.name}, 월급: ${employee.pay}`)
  }
}