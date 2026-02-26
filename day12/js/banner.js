const bannerWrap = document.querySelector("#banner-wrap")

// 몇 초 뒤에
setInterval(() => {
  console.log(bannerWrap)
  bannerWrap.style.transform = "translate(-1280px, 0)"
}, 3000)

// 몇 초 마다
let count = 1
let gap = 1280
let movePx = gap * count || 1

const bannerInterval =  setInterval(() => {
  movePx = gap * count || 1
  bannerWrap.style.transform = `translate(-${movePx}, 0)`
  count++
  count = count % 5
  if(count === 1) {
     bannerWrap.style.transition = "none"
     bannerWrap.style.transform = `translate("1280px", 0)`
  }else{
    bannerWrap.style.transition = "all 0.5s ease-in-out"
  }
}, 1000)

setTimeout(() => {
  clearInterval.bannerInterval
}, 10000)