/* ==========================================================================
                            LETTER.JS
========================================================================== */

/*
    DEV

    Gives the paper a very subtle
    floating effect.

    Nothing dramatic.

    We want elegance.
*/

document.addEventListener("DOMContentLoaded",()=>{

    floatingLetter();

});

/* ==========================================================
                    FLOAT
========================================================== */

function floatingLetter(){

    const paper=document.querySelector(".letter-paper");

    if(!paper) return;

    let angle=0;

    function animate(){

        angle+=0.015;

        paper.style.transform=

        `translateY(${Math.sin(angle)*4}px)`;

        requestAnimationFrame(animate);

    }

    animate();

}

/* ==========================================================
                PARAGRAPH FADE
========================================================== */

const paragraphs=

document.querySelectorAll(".letter-paper p");

const observer=

new IntersectionObserver(

entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{

threshold:.35

}

);

paragraphs.forEach(p=>{

observer.observe(p);

});