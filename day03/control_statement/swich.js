//switch(값){}

//전화 상담
// 1. 카드문의
// 2. 통장 잔고
// 3. 잔고 확인
// 0. 상담사 연결

let choice = 3
switch(choice){
  case 1:
    console.log("통장문의");
    break
  case 2:
    break
    console.log("통장잔고"); // 데드코드
  case 3:
    console.log("잔고확인");
    break
  case 0:
    console.log("상담사연결");
    break
  default:
    console.log("카드문의");
    break 
}


