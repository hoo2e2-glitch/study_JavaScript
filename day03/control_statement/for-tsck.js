// 1부터 10까지 출력하기
// 이름을 5번 출력하기

// for(let i = 0; i < 10; i++){
//   console.log(i + 1)            //값이 바뀜
// }

//  for(let i = 0; i < 5; i++){
//    console.log("홍길동")
//  }
// for(let i = 0; i < 20; i++){
//   if(i % 3){
//   console.log(i)
//   }
//  }




for(let i = 0; i < 10; i++){
  let num = i + 1;
  if(num === 5){
  continue;
  }
  console.log(num)
}