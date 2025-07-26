let heros5 = document.querySelector(".heros-5")  
let heros5Card = document.querySelector(".heros-5-hover-card") 
let heros5Vedio = document.querySelector(".heros-5-hover-vedio-bg") 

let heros5Roe1 = document.querySelector(".heros-5-row-1")
let heros5Roe2 = document.querySelector(".heros-5-row-2")
let heros5Roe3 = document.querySelector(".heros-5-row-3")
let heros5Roe4 = document.querySelector(".heros-5-row-4")
let heros5Roe5 = document.querySelector(".heros-5-row-5")
let heros5Roe6 = document.querySelector(".heros-5-row-6")
let heros5Roe7 = document.querySelector(".heros-5-row-7") 

let mobileMenu = document.querySelector(".mobile-menu-text")

let mobileCutIcon = document.querySelector(".mobile-cut-icon")
let mobileMenuIcon = document.querySelector(".mobile-menu-icon")

let aft = document.querySelector(".mobile-menu-text::after")

let mainNaSlidervBg = document.querySelector(".main-nav-slider-bg")
let welocomWindow = document.querySelector(".welocom-window")
let WindowAnchors = document.querySelectorAll(".welocom-window-a") 
let navItem = document.querySelectorAll(".nav-item")
let tl = gsap.timeline() 




heros5.addEventListener("mouseenter" , ( ()=> {
    heros5Card.style.display = "block"
})) 

heros5.addEventListener("mouseleave" , ( ()=> {
    heros5Card.style.display = "none"
}))

heros5Roe1.addEventListener("mouseenter", () => {
    heros5Card.style.backgroundImage = "url('images/heros-5-card-0.webp')";
}); 

heros5Roe2.addEventListener("mouseenter", () => {
    heros5Vedio.style.display = "block"
});

heros5Roe2.addEventListener("mouseleave", () => {
    heros5Vedio.style.display = "none"
});

heros5Roe3.addEventListener("mouseenter", () => {
    heros5Card.style.backgroundImage = "url('images/heros-5-card-3.webp')";
});

heros5Roe4.addEventListener("mouseenter", () => {
    heros5Card.style.backgroundImage = "url('images/heros-5-card-4.jpg')";
}); 

heros5Roe5.addEventListener("mouseenter", () => {
    heros5Card.style.backgroundImage = "url('images/heros-5-card-5.jpg')";
}); 

heros5Roe6.addEventListener("mouseenter", () => {
    heros5Card.style.backgroundImage = "url('images/heros-5-card-6.webp')";
}); 

heros5Roe7.addEventListener("mouseenter", () => {
    heros5Card.style.backgroundImage = "url('images/heros-5-card-7.webp')";
}); 






mobileMenu.addEventListener("click" , ()=> { 

   
   
    if ( mainNaSlidervBg.classList.contains("display-none") ) { 

        gsap.to(".mobile-menu-underlay", {
            display : "block" , 
            x : "-100%" ,
            duration : .5 ,
        });



        mainNaSlidervBg.classList.remove("display-none")
        mainNaSlidervBg.classList.add("display-block") 

    } else {

        mainNaSlidervBg.classList.remove("display-block");
        mainNaSlidervBg.classList.add("display-none"); 

        gsap.to(".mobile-menu-underlay", {
            display : "block" , 
            x : "100%" ,
            duration : .5 ,
        });


    }
})
  



tl.from (WindowAnchors , {
    deley : .5,
    x : "10vw" ,
    duration : 1 , 
    opacity : 0 , 
    stagger : .3 ,
})

tl.to(".welocom-window", {
    top : "-100%" ,
    duration : 1.2 ,
});



