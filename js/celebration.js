/* ==========================================================================
                        CELEBRATION.JS
========================================================================== */

document.addEventListener(

"celebrate",

()=>{

    confetti();

    hearts();

});

/* ==========================================================
                CONFETTI
========================================================== */

function confetti(){

    const container=

    document.querySelector("#celebration");

    const colors=[

        "#D4AF37",

        "#F7F4EE",

        "#A03C50",

        "#FFFFFF"

    ];

    for(let i=0;i<120;i++){

        const piece=

        document.createElement("span");

        piece.className="confetti";

        piece.style.left=

        Math.random()*100+"vw";

        piece.style.background=

        colors[Math.floor(Math.random()*colors.length)];

        piece.style.animationDuration=

        3+Math.random()*4+"s";

        piece.style.animationDelay=

        Math.random()*2+"s";

        container.appendChild(piece);

        piece.addEventListener(

        "animationend",

        ()=>piece.remove());

    }

}

/* ==========================================================
                HEARTS
========================================================== */

function hearts(){

    const container=

    document.querySelector("#celebration");

    const emojis=[

    "❤",

    "🤍",

    "💕",

    "💖"

    ];

    let interval=

    setInterval(()=>{

        const heart=

        document.createElement("div");

        heart.className=

        "floating-heart";

        heart.innerHTML=

        emojis[

        Math.floor(

        Math.random()*emojis.length)];

        heart.style.left=

        Math.random()*100+"vw";

        heart.style.animationDuration=

        5+Math.random()*3+"s";

        container.appendChild(heart);

        heart.addEventListener(

        "animationend",

        ()=>heart.remove());

    },250);

    setTimeout(()=>{

        clearInterval(interval);

        document.body.classList.add(

        "after-yes");

    },7000);

}