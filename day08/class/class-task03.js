// 학생의 클래스를 만들고
// 수학, 국어, 영어 점수를 입력 받아 학생의 총점과 평균을 출력하시오.

class student{


constructor(name, math, korean, eng){
  this.name = name
  this.math = math
  this.korean = korean
  this.eng = eng
  this.total = math + korean + eng
  this.aver = (this.total / 3).toFixed(2)
  
}

 introduce(){
    console.log(`${this.name}님의 성적\n 총 점: ${this.total}점\n 평 균: ${this.aver}점`)
  }

}


const student1 = new student("잉", 21, 100, 90)
const student2 = new student("양", 23, 80, 70)
const student3 = new student("용", 27, 50, 60)

student1.introduce()
student2.introduce()
student3.introduce()




