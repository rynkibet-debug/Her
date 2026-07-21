/* ==========================================================================
                                HERO.JS
                    CHAPTER I CONTROLLER
   ========================================================================== */

/*
    DEV

    Handles only Hero interactions.

    Stars are handled separately
    inside stars.js
*/

document.addEventListener("DOMContentLoaded",()=>{

    heroSetup();

});

function heroSetup(){

    const begin=document.getElementById("beginButton");

    if(!begin) return;

    begin.addEventListener("mouseenter",()=>{

        begin.style.transform="translateY(-4px)";

    });

    begin.addEventListener("mouseleave",()=>{

        begin.style.transform="";

    });

    begin.addEventListener("click",()=>{

        begin.disabled=true;

        begin.textContent="Loading...";

        setTimeout(()=>{

            document
            .getElementById("journey")
            .scrollIntoView({

                behavior:"smooth"

            });

            begin.textContent="Begin";

            begin.disabled=false;

        },450);

    });

}