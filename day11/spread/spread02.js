const animal1 = {
  cat: "야옹이",
  dog: "누렁이",
  cow: "얼룩이",
  tiger: "어흥이"
}

// 깊은복사
// spread + destructuring
const {cat,...animal2} =animal1

const user = {
  name: "홍",
  password: "1234",
  address: "강남",
  email: "@gail.com",
  phone: "010-9999-9999"
}

const {password, ...removePasswordUser} = user
console.log(user)

