/* ==========================================================================
                            HOME.JS
========================================================================== */

/*
    DEV

    Change the date below
    after she says yes ❤️
*/

document.addEventListener(

"DOMContentLoaded",

()=>{

    relationshipCounter();

});

/* ==========================================================
                COUNTER
========================================================== */

function relationshipCounter(){

    const counter=

    document.getElementById(

    "loveCounter");

    if(!counter) return;

    /*
        DEV

        Change this date.
    */

    const startDate=

    new Date("2026-07-20");

    function update(){

        const now=new Date();

        const diff=

        now-startDate;

        const days=

        Math.floor(

        diff/

        (1000*60*60*24)

        );

        const hours=

        Math.floor(

        (diff/

        (1000*60*60))%24

        );

        counter.innerHTML=

        `${days} Days<br>${hours} Hours`;

    }

    update();

    setInterval(update,60000);

}

/* ==========================================================
                CARD RIPPLE
========================================================== */

document

.querySelectorAll(

".home-card"

)

.forEach(card=>{

card.addEventListener(

"mousemove",

e=>{

const rect=

card.getBoundingClientRect();

const x=

e.clientX-rect.left;

const y=

e.clientY-rect.top;

card.style.setProperty(

"--x",

x+"px"

);

card.style.setProperty(

"--y",

y+"px"

);

});

});