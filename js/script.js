document.querySelectorAll("a[href^='#']").forEach(link=>{
link.addEventListener("click",e=>{
e.preventDefault();
document.querySelector(link.getAttribute("href"))
.scrollIntoView({behavior:"smooth"});
});
});

function reveal(){
document.querySelectorAll(".reveal").forEach(el=>{
const top=el.getBoundingClientRect().top;
if(top<window.innerHeight-100){
el.classList.add("active");
}
});
}
window.addEventListener("scroll",reveal);
reveal();
