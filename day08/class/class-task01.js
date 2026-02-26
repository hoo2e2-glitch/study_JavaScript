// 학생 추상화
class Student {
  constructor(id, name, age){
    this.id = id
    this.name = name
    this.age = age
  }
}

// 학생 객체화 3개
const hong = new Student(1, "홍길동", 20)
const jang = new Student(2, "장보고", 15)
const le = new Student(3, "이규혁", 5)