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