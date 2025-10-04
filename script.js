


const hamburger = document.querySelector(".hamburger")
const navContent = document.querySelector(".nav-content")
const body = document.body;

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active")
  navContent.classList.toggle("active")
  body.classList.toggle("no-scroll");
})

function closeMenu() {
  hamburger.classList.remove("active")
  navContent.classList.remove("active")
  body.classList.remove("no-scroll");
}