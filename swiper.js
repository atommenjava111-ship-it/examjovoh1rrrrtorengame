  // const urlapi = "https://69954072b081bc23e9c26ff3.mockapi.io/game"
// let swiperslide = document.querySelector('.img')
// const swiper = new Swiper('.swiper', {

//   direction: 'horizontal',
//   loop: true,

// autoplay:{
// delay:2000,
// },

//   pagination: {
//     el: '.swiper-pagination',
//   },


//   navigation: {
//     nextEl: '.swiper-button-next',
//     prevEl: '.swiper-button-prev',
//   },

//   scrollbar: {
//     el: '.swiper-scrollbar',
//   },
// });
const urlapi2 = "https://69954072b081bc23e9c26ff3.mockapi.io/game"
let swiperWrapper = document.querySelector(".swiper-wrapper")
async function getData(){
 let res = await fetch(urlapi2)
 let data = await res.json()

 renderdata2(data)

 new Swiper('.swiper', {
   loop: true,
   autoplay:{
     delay:2000
   },
 
  effect: 'creative',
  creativeEffect: {
    prev: {
      translate: [0, 0, -400],
    },
    next: {
      translate: ['100%', 0, 0],
    },
  },
 })
}

function renderdata2(data){
 data.forEach(item=>{
  swiperWrapper.innerHTML += `
   <div class="swiper-slide">
     <img src="${item.gameImg}">
   </div>
  `
 })
}

getData()