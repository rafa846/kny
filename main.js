function playAudio() {
  const sound = document.getElementById("sound")
  const navbar = document.querySelector(".navbar")
  const body = document.body
  if(body.style.backgroundImage == "none") {
    body.style.backgroundImage = "url(bg-infinity-castle.webp)"
    body.style.color = "white"

  }else {
    body.style.backgroundImage = "none"
    body.style.color = "black"

  }
  sound.play();
}



const btn = document.getElementById("btn")
const music = document.getElementById("backsound")
const slider = document.getElementById("sliderVolume")



function playMusic() {

  if (music.paused) {
    music.play()
    btn.textContent = "⏸"

  } else {
    music.pause()
    btn.textContent = "▶"
  }
}

// -------------------------------------------// 

const btn_fav = document.querySelector(".btn-fav")
const sfx = document.getElementById("sfx")
function mainkan() {
  if (sfx.paused) {
    sfx.play()
    btn_fav.textContent = "⏸"
  } else {
    sfx.pause()
    btn_fav.textContent = "▶"
  }
}

sfx.addEventListener("ended", () => {
  btn_fav.textContent = "▶"
});

const hamburger = document.querySelector(".hamburger")
const menu = document.querySelector(".menu")

hamburger.addEventListener("click",function() {
  menu.classList.toggle("active")
})



// const audio = document.getElementById("backsound")
// const btn = document.getElementById("btn")
// btn.addEventListener("click",function() {
//   audio.play()
// })