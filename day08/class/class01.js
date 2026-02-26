function Animal12(name, age, species, feed){
  this.name = name 
  this.age = age 
  this.apecies = species 
  this.feed = feed 
}

// Animal12 ()
// Animal12 {}
// new Animal12 ()

// 추상화
class Animal {

  static age = 10

  constructor(name, age, species, feed){
    this.name = name;
    this.age = age ;
    this.apecies = species; 
    this.feed = feed;
  }
}
// console.log(new Animal())

// const rabbit = new Animal("토끼", 20, "동물원", "사료")
// console.log(rabbit.age)
// const cat = new Animal("고양이", 30, "동물원", "사료")
// console.log(cat.age)
// const dog = new Animal("개", 10, "동물원", "사료")
// console.log(dog.age)

// // 학교
// class school {
//   constructor(sbj, tech, grad){
//     this.sbj = sbj;
//     this.tech = tech;
//     this.grad = grad;
//   }
// }

// const kim = new school ("수학", "양양양", "1학년")
// const jun = new school ("과학", "양양양", "2학년")
// const yang = new school ("영어", "양양양", "3학년")

//=======================================================

function Animal2(name, age, species, feed){
  this.name = name;
  this.age = age;
  this.species = species;
  this.feed = feed;
}

new Animal2() 

class Animal {

  static age = 10

  constructor(name, age, species, feed){
    this.name = name || "";
    this.age = age || 0;
    this.species = species || "";
    this.feed = feed || "";
  }

}

const rabbit = new Animal("규혁", 20, "포유류", "누네띠네")
const cat = new Animal("냥아치", 5, "고양이", "사료")
const dog = new Animal("댕멍청이", 3, "강아지", "사료")
