const slides=document.querySelectorAll(".slide");
const nextBtn=document.getElementById("next");
const prevBtn=document.getElementById("prev");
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

},7000);