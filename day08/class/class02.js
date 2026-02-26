class Data {
  data = 10
  static data_s = 10 // 모든 객체가 함께 쓰는 하나의 값

  increase(){
    this.data++
  }
  increaseS(){
    Data.data_s++
  }
}
// 생성자 안만들면 undefined
// console.log(Data.data)

// console.log(Data.data_s)

// let staticTest = new Data(); // 객체화 //heap에 data 프로토타입의만든다// new가 담고 // data 프로토타입의 주소값이 들어가있음
// staticTest.increase()
// staticTest.increase()
// staticTest.increase()
// staticTest.increase()
// staticTest.increase()
// staticTest = new Data();
// staticTest.increase()
// staticTest.increase()
// staticTest.increase()
// staticTest.increase()
// staticTest.increase()
// console.log(staticTest.data)

// 정적메모리
// static
// 인스턴스 끼리 공통으로 사용할때 필요
let staticTest = new Data(); // 객체화 //heap(동적메모리)에 할당, data 프로토타입의만든다// new가 들고 반환 // data 프로토타입의 주소값이 들어가있음
staticTest.increaseS()
staticTest.increaseS()
staticTest.increaseS()
staticTest.increaseS()
staticTest.increaseS()
staticTest = new Data();
staticTest.increaseS()
staticTest.increaseS()
staticTest.increaseS()
staticTest.increaseS()
staticTest.increaseS()
console.log(Data.data_s) // 해당calss 호출해서 해당 값 출력
console.log(staticTest.data_s) // x
