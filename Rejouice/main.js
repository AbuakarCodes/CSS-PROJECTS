// gsap.registerPlugin(ScrollTrigger);

// // Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

// const locoScroll = new LocomotiveScroll({
//   el: document.querySelector("main"),
//   smooth: true
// });
// // each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
// locoScroll.on("scroll", ScrollTrigger.update);

// // tell ScrollTrigger to use these proxy methods for the "main" element since Locomotive Scroll is hijacking things
// ScrollTrigger.scrollerProxy("main", {
//   scrollTop(value) {
//     return arguments.length ? locoScroll.scrollTo(value, 0, 0) : locoScroll.scroll.instance.scroll.y;
//   }, // we don't have to define a scrollLeft because we're only scrolling vertically.
//   getBoundingClientRect() {
//     return {top: 0, left: 0, width: window.innerWidth, height: window.innerHeight};
//   },
//   // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
//   pinType: document.querySelector("main").style.transform ? "transform" : "fixed"
// });














let heros1 = document.querySelector(".heros-1")
let heros7 = document.querySelector(".heros-7")

let playReel1 = document.querySelector(".play-reel-hero-1") 
let playReel7 = document.querySelector(".play-reel-hero-7")
 
let tital = document.querySelector('.tital')

let dropDown = document.querySelector('.menu-drop-down')

let menu = document.querySelector('.menu')
let closee = document.querySelector('.close')

let heros4Card1 = document.querySelector('.heros-4-card-1')
let heros4Card2 = document.querySelector('.heros-4-card-2')
let heros4Card3 = document.querySelector('.heros-4-card-3')

let heros4CardImg1 = document.querySelector('.heros-4-card-1-img')
let heros4CardImg2 = document.querySelector('.heros-4-card-2-img')
let heros4CardImg3 = document.querySelector('.heros-4-card-3-img')

let menuH4 = document.querySelectorAll('.menu-2-animation-div h4')

let = underlineOuter = document.querySelectorAll('.underline-animation-outer')
let = underlineOuterBlack = document.querySelectorAll('.underline-animation-outer-black')

let = heros2P = document.querySelector('.heros-2-2 p')
let = heros5H1 = document.querySelector('.heros-5 h1')
let = heros8H1 = document.querySelector('.heros-8 h1')

let heros3amimationOuter = document.querySelectorAll('.heros-3-animation-outer h1')
let heros9amimationOuter = document.querySelectorAll('.heros-9-animation-outer h1')
 



function cursor (section , cursorId) {
    
section.addEventListener("mousemove" , (location)=> {
    gsap.to( cursorId, {
        x: location.x,
        y: location.y
    })
})

}
cursor(heros1 , playReel1)
cursor(heros7 , playReel7)



// tital 

// gsap.to(tital , {
//     top : "-100%" ,
//     duration : 2 ,
// })

// tital 


// menu-drop-down


// menu.addEventListener("click", () => { 
//     menu.classList.add("display-none");
//     closee.classList.remove("display-none");
//     closee.classList.add("display-block");

//     gsap.to(dropDown, {
//         top: "0%", 
//         duration: 2,
//     });

//     gsap.fromTo(menuH4, 
//         { y: "-10vw", opacity: 0.5 }, 
//         { y: "0vw", opacity: 1, duration: 1, delay: 0.7 }
//     );

//     closee.style.color = "black";
// });

// closee.addEventListener("click", () => {
//     closee.classList.remove("display-block");
//     closee.classList.add("display-none");

//     menu.classList.remove("display-none"); 
//     menu.classList.add("display-block");

//     gsap.to(dropDown, {
//         top: "-100%", 
//         duration: 2,
//     });

//     gsap.to(menuH4, {
//         y: "0vw", 
//         opacity: 1, 
//         duration: 1,
//     });
// });


menu.addEventListener("click" , ()=> { 


    menu.classList.add("diplay-none") 

    closee.classList.remove("diplay-none")
    closee.classList.add("diplay-block")


    gsap.to( dropDown , {
        top : "0%" , 
        duration : 2 , 
    })

    // gsap.from(menuH4 , {
    //     y : "-10vw" ,
    //     opacity : .5 , 
    //     duration : 1 ,
    //     delay : .7 ,
    //  })

    gsap.fromTo(menuH4, 
                { y: "-10vw", opacity: 0.5 }, 
                { y: "0vw", opacity: 1, duration: 1, delay: 0.7 }
            );

    closee.style.color="black"

})

closee.addEventListener("click" , ()=> {

    closee.classList.remove("diplay-block")
    closee.classList.add("diplay-none") 

    menu.classList.remove("diplay-none") 
    menu.classList.add("diplay-block")


    gsap.to( dropDown , {
        top : "-130%" , 
        duration : 2 , 
    })
    
    gsap.to(menuH4 , {
        y : "-10vw" ,
        opacity : .5 , 
        duration : 1 ,
        // delay : 1 ,
    })
    
})

// menu-drop-down


// menu-drop-down-animation

// menu.addEventListener("click" , ()=> {
//     gsap.from(menuH4 , {
//         y : "-10vw" ,
//         opacity : .5 , 
//         duration : 1 ,
//         delay : 1 ,
//     })
// })

// closee.addEventListener("click" , ()=> {
    // gsap.to(menuH4 , {
    //     y : "-10vw" ,
    //     opacity : .5 , 
    //     duration : 1 ,
    //     // delay : 1 ,
    // })
// })

// menu-drop-down-animation




// heros-4-card


        
    function heros4CardAnimation(section , sectionImg ) {
        
        section.addEventListener("mouseenter" , ()=> {
        
            gsap.to(sectionImg , {
                opacity : 0 ,
                duration : .3 ,
            })
            
        })
        
        section.addEventListener("mouseleave" , ()=> {
            gsap.to(sectionImg , {
                opacity : 1 ,
                duration : .3 ,
            })
        })

    }

heros4CardAnimation(heros4Card1 , heros4CardImg1 )
heros4CardAnimation(heros4Card2 , heros4CardImg2 )
heros4CardAnimation(heros4Card3 , heros4CardImg3 )


// heros-4-card 



underlineOuter.forEach(element => {
    element.addEventListener("mouseenter", () => {
     
        gsap.from(element, {
            duration: .5, 
            '--underline-position': '0%', 
        });

    });

    element.addEventListener("mouseleave", () => {

        gsap.to(element, {
            
            duration: .5, 
            '--underline-position': '100%' ,  
        });

    });
});

underlineOuterBlack.forEach(element => {
    element.addEventListener("mouseenter", () => {
     
        gsap.from(element, {
            duration: .5, 
            '--underline-position': '0%', 
        });

    });

    element.addEventListener("mouseleave", () => {

        gsap.to(element, {
            
            duration: .5, 
            '--underline-position': '100%' ,  
        });

    });
});







// menuH4

let tl = gsap.timeline();
menuH4.forEach(element => {

    element.addEventListener("mouseenter" ,()=> {     
      
        gsap.to( element , {
        y : '-100%' , 
        cursor : "pointer"
        })

        // tl.from( element , {
        // y : '0%' , 
        // })

    }) 

}); 


menuH4.forEach(element => {

    element.addEventListener("mouseleave" ,()=> {     
      
        gsap.to( element , {
        y : '0%' , 
        })

        // tl.to( element , {
        // y : '50%' , 
        // })

    }) 

}); 





// menuH4


// TextAnimation

function herosTextAnimation(section , trigger) {
    
    gsap.from (section , {
        y : 120 ,
        opacity : 0 ,
        stagger : 0.5 ,
        duration : 2 , 
        scrollTrigger : {
            trigger : trigger ,
            scroller : "body",
            start : "top 47%" ,
            end : "top 56%" ,
            // markers : true ,
            scrub : 2 ,
        }
    })

}
// TRIGGER ARGUMENT(2) MUST BE IN ""
herosTextAnimation(heros2P , ".heros-2")
herosTextAnimation(heros5H1 , ".heros-5")
herosTextAnimation(heros8H1 , ".heros-8")

// TextAnimation

// SMALL TEXT ANIMATON 

function smallAnimation(section , trigger) {
    
    gsap.from (section , {
        top : "10vw", 
        duration : 2 , 
    
    
        scrollTrigger : {
            trigger : trigger ,
            scroller : "body",
            start : "top 27%" ,
            end : "top 27%" ,
            // markers : true ,
            scrub : 2 ,
        }
    
    })

}
smallAnimation(heros3amimationOuter , ".heros-3")
smallAnimation(heros9amimationOuter , ".heros-9")

// SMALL TEXT ANIMATON 

