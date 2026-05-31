let video = document.querySelector(".video-container video");
let initialtxt= document.querySelector(".initial")

function show() {
    video.style.display = "block";
  }
  
  setTimeout(show, 1500);
 
  gsap.to(".initial ",{
    opacity:0,
    delay:2
});


let tl = gsap.timeline();

tl.from(".text-top h1, .text-top p",{
    duration:1.3,
    delay:6,
    opacity:0,
    scale:0.92,
    stagger:0.3
},"same")

tl.from(".text-bottom img, .text-bottom button ",{
    opacity:0,
    delay:6.4,
    stagger:0.8
},"same")
tl.from(".last ",{
    opacity:0,
    delay:7.6,
    stagger:0.13
},"same")



gsap.from("nav a",{
  duration:0.6,
  opacity: 0,
  stagger: 0.1
})

//text animation for 2nd page


gsap.from(".part1 h1",{
  duration:1,
  opacity:0,
  y: 50,
  
  scrollTrigger: {
    trigger:".part1 h1",
    scroller: "body",
    start: "top 75%",
    toggleActions: "play restart play reverse",
  }
});


gsap.from(".part2 h1",{
  duration:1,
  opacity:0,
  y: 50,
  
  scrollTrigger: {
    trigger:".part2 h1",
    scroller: "body",
    start: "top 75%",
    toggleActions: "play restart play reverse",
  }
});


gsap.from(".links a",{
  duration:1,
  opacity:0,
  y: 50,
  stagger: 0.4,
  
  scrollTrigger: {
    trigger:".links a",
    scroller: "body",
    start: "top 50%",
    toggleActions: "play restart play reverse",
  }
});



function next(){
  gsap.to(".scroller-part",{
  left: 200,
  })
}


let images = document.querySelectorAll(".boxes img");
//change color animation
let black = document.querySelector(".checkmark1");
let silver = document.querySelector(".checkmark2");
let clr1 = document.querySelector(".clr1");
let clr2 = document.querySelector(".clr2");


black.addEventListener("click",()=>{
  clr2.style.opacity="0";
  clr1.style.opacity="1";
  silver.style.border="2px solid transparent";
  black.style.border="2px solid white"
  let counter = 1
images.forEach(img => {
 img.src = `./media/black${counter}.jpg`;
 counter++;
});
})

silver.addEventListener("click",()=>{
  clr2.style.opacity="1";
  clr1.style.opacity="0";
  black.style.border="2px solid transparent";
  silver.style.border="2px solid white"
  let counter = 1
images.forEach(img => {
 img.src = `./media/white${counter}.jpg`;
 counter++;
});
})

