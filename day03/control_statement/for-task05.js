// 별 찍기
//     *
//    ***
//   *****
//  *******
// *********

// 알고리즘
// 공백문자 4, 별 1
// console.log("    *")
// 공백문자 3, 별 3
// console.log("   ***")
// 공백문자 2, 별 5
// console.log("  *****")
// 공백문자 1, 별 7
// console.log(" *******")
// 공백문자 0, 별 9
// console.log("*********")

const n = 5;

for(let i = 0; i < n; i++){
  let line = ""
  for(let j = 0; j < n - i - 1; j++){
    line += " "
  }
  for(let k = 0; k < 2 * i + 1; k++){
    line += "*"
  }
  console.log(line)
}
//===================================================================

// 구구단
// 이중 for문 2단 ~ 9단 구구단 만들기
for(let i = 0; i < 8 ; i++){
    let numI = i + 2;
      for(let j = 0; i < 9; i++){
      let num = j + 1
      console.log(`${numI} * ${num} = ${numI} * ${num}`)
}
}
for(let i = 0; i < 9; i++){
  let num = i + 1
  console.log(`2 * ${num} = ${2 * num}`)
}
for(let i = 0; i < 9; i++){
  let num = i + 1
  console.log(`3 * ${num} = ${3 * num}`)
}
for(let i = 0; i < 9; i++){
  let num = i + 1
  console.log(`4 * ${num} = ${4 * num}`)
}

//=================================================================

// 별 찍기
//     *
//    ***
//   *****
//  *******
// *********

// 알고리즘
// 공백문자 4, 별 1
// console.log("    *")
// 공백문자 3, 별 3
// console.log("   ***")
// 공백문자 2, 별 5
// console.log("  *****")
// 공백문자 1, 별 7
// console.log(" *******")
// 공백문자 0, 별 9
// console.log("*********")

// const n = 5;
// for(let i = 0; i < n; i++){
//   let line = ""
//   for(let j = 0; j < n - i - 1; j++){
//     line += " "
//   }
//   for(let k = 0; k < 2 * i + 1; k++){
//     line += "*"
//   }
//   console.log(line)
// }

// 구구단
// 이중 for문 2단 ~ 9단 구구단 만들기
// for(let i = 0; i < 9; i++){
//   let num = i + 1
//   console.log(`2 * ${num} = ${2 * num}`)
// }

// 2 ~ 9 단 
for(let i = 0; i < 8; i++){
  // 2 ~ 9
  let dan = i + 2;
  for(let j = 0; j < 9; j++){
    // 1 ~ 9
    let num = j + 1
    console.log(`${dan}단: ${dan} * ${num} = ${dan * num}`)
  }
}



