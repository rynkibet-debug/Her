/* ==========================================================================
                    CONSTELLATION.JS
========================================================================== */

document.addEventListener("DOMContentLoaded",()=>{

    createConstellation();

});

/* ==========================================================
                REASONS
========================================================== */

const reasons=[

"Your smile gets me every time.",

"You got The Vibe.",

"I can be completely myself around you.",

"You Got a big forehead",

"You've become my favourite notification.",

"You make me wanna become a better version of me.",

"I admire your attitude.",

"That PUM PUM bring liiiiiife.",

"I simply love being around you.",

"Hio forehead maaaaaan."

];

/* ==========================================================
                STAR POSITIONS
========================================================== */

const positions=[

[15,18],
[28,42],
[42,15],
[56,35],
[73,22],
[81,52],
[64,74],
[37,72],
[18,63],
[51,53]

];

function createConstellation(){

    const stars=

    document.querySelectorAll(".reason-star");

    const popup=

    document.getElementById("reasonPopup");

    stars.forEach((star,index)=>{

        star.style.left=

        positions[index][0]+"%";

        star.style.top=

        positions[index][1]+"%";

        star.addEventListener("click",()=>{

            popup.innerHTML=

            reasons[index];

            popup.classList.add("show");

            clearTimeout(window.reasonTimer);

            window.reasonTimer=

            setTimeout(()=>{

                popup.classList.remove("show");

            },2600);

            sparkle(star);

        });

    });

}

/* ==========================================================
                SPARKLE
========================================================== */

function sparkle(star){

    star.animate([

    {

        transform:"scale(1)"

    },

    {

        transform:"scale(2)"

    },

    {

        transform:"scale(1)"

    }

    ],{

        duration:550,

        easing:"ease"

    });

}