// Header
const navbar = document.querySelector("header");

window.onscroll = () => {
  if (window.scrollY > 100) {
    navbar.classList.add("bg-primary-dark");
    navbar.classList.add("border-b");
    navbar.classList.add("border-gray");
  } else {
    navbar.classList.remove("bg-primary-dark");
    navbar.classList.remove("border-b");
    navbar.classList.remove("border-gray");
  }
};

//Mobile menu

const humburger = document.querySelector("#humburger");
const menu = document.querySelector("#menu");
const burgerIcon = document.querySelector("#burgerIcon");

humburger.addEventListener("click", () => {
  menu.classList.toggle("hidden");

  burgerIcon.classList.toggle("fa-bars");
  burgerIcon.classList.toggle("fa-xmark");
});

// testimonial
const userTexts = document.getElementsByClassName("user-text");
const userPics = document.getElementsByClassName("user-pic");

function showReview() {
  for (userPic of userPics) {
    userPic.classList.remove("active-pic");
  }

  for (userText of userTexts) {
    userText.classList.remove("active-text");
  }

  let i = Array.from(userPics).indexOf(event.target);

  userPics[i].classList.add("active-pic");
  userTexts[i].classList.add("active-text");
}

// rotating cards
const toggleBtn = document.getElementById("toggleBtn");

const card_1_front = document.querySelector("#card_1_front");
const card_1_back = document.querySelector("#card_1_back");

const card_2_front = document.querySelector("#card_2_front");
const card_2_back = document.querySelector("#card_2_back");

const card_3_front = document.querySelector("#card_3_front");
const card_3_back = document.querySelector("#card_3_back");

toggleBtn.addEventListener("change", () => {
  card_1_front.classList.toggle("rotate-y-neg-180");
  card_1_back.classList.toggle("rotate-y-180");

  card_2_front.classList.toggle("rotate-y-neg-180");
  card_2_back.classList.toggle("rotate-y-180");

  card_3_front.classList.toggle("rotate-y-neg-180");
  card_3_back.classList.toggle("rotate-y-180");
});
