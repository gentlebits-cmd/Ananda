const slides=document.querySelectorAll(".slide");
const nextBtn=document.getElementById("next");
const prevBtn=document.getElementById("prev");
const menuBtn=document.getElementById("menu-btn");
const scheduleBtn=document.querySelector(".schedule");
const section=document.getElementById('schedule');
const registerBtn=document.querySelector(".register-button");
const reg=document.getElementById("register");


const menuList=document.getElementById("menu-list");
menuBtn.addEventListener("click",function(){
  menuList.classList.toggle("show");
});
scheduleBtn.addEventListener("click",function(){
section.scrollIntoView({
  behavior:"smooth"
});
});
registerBtn.addEventListener("click",function(){
reg.scrollIntoView({
  behavior:"smooth"
});
});


let index=0;
function showSlide(n){
  index=(n+slides.length) %  slides.length;
slides.forEach(slide=>slide.classList.remove("active"));
slides[index].classList.add("active");
}
nextBtn.addEventListener("click",()=>{
  index=index+1;
  showSlide(index);
});
prevBtn.addEventListener("click", ()=>{
  index=index-1;
  showSlide(index);
});
setInterval(()=>{
  showSlide(index+1);
}, 6000);
const form = document.querySelector(".registration-form");

const nameInput = document.getElementById("fullname");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const classInput = document.getElementById("class");

const nameError = document.getElementById("nameError");
const phoneError = document.getElementById("phoneError");
const emailError = document.getElementById("emailError");
const classError = document.getElementById("classError");
const successMsg = document.getElementById("successMsg");

function validateName() {
  const value = nameInput.value.trim();
  if (!/^[A-Za-z]+(\s+[A-Za-z]+)+$/.test(value)) {
    nameError.textContent = "Please enter your full name (letters only).";
    return false;
  }
  nameError.textContent = "";
  return true;
}

function validatePhone() {
  const value = phoneInput.value.trim();
  if (!/^\d{10}$/.test(value)) {
    phoneError.textContent = "Phone number must be exactly 10 digits.";
    return false;
  }
  phoneError.textContent = "";
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    emailError.textContent = "Please enter a valid email address.";
    return false;
  }
  emailError.textContent = "";
  return true;
}

function validateClass() {
  if (classInput.value === "") {
    classError.textContent = "Please choose a class.";
    return false;
  }
  classError.textContent = "";
  return true;
}

nameInput.addEventListener("blur", validateName);
phoneInput.addEventListener("blur", validatePhone);
emailInput.addEventListener("blur", validateEmail);
classInput.addEventListener("change", validateClass);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nameOk = validateName();
  const phoneOk = validatePhone();
  const emailOk = validateEmail();
  const classOk = validateClass();

  if (nameOk && phoneOk && emailOk && classOk) {
    successMsg.textContent =
      "Thank you, " + nameInput.value.trim() + "! We will reach out to you soon.";
    form.reset();
  
  } else {
    successMsg.textContent = "";
  }
});