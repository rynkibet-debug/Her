/* ==========================================================================
                            GALLERY.JS
========================================================================== */

/*
    ==========================================================
                        DEV NOTES
    ==========================================================

    1. Add/remove images below.

    2. Add matching captions.

    Example:

    images/gallery/1.jpg

    captions[0]

*/

const gallery = [

{
    image:"images/gallery/1.jpg",
    caption:"Our first memory together."
},

{
    image:"images/gallery/2.jpg",
    caption:"Replace this with your own."
},

{
    image:"images/gallery/3.jpg",
    caption:"Replace this with your own."
},

{
    image:"images/gallery/4.jpg",
    caption:"Replace this with your own."
},

{
    image:"images/gallery/5.jpg",
    caption:"Replace this with your own."
},

{
    image:"images/gallery/6.jpg",
    caption:"Replace this with your own."
},

{
    image:"images/gallery/7.jpg",
    caption:"Replace this with your own."
},

{
    image:"images/gallery/8.jpg",
    caption:"Replace this with your own."
},

{
    image:"images/gallery/9.jpg",
    caption:"Replace this with your own."
},

{
    image:"images/gallery/10.jpg",
    caption:"Replace this with your own."
},

{
    image:"images/gallery/11.jpg",
    caption:"Replace this with your own."
},

{
    image:"images/gallery/12.jpg",
    caption:"Our story is only beginning ❤️"
}

];

/* ==========================================================
                    ELEMENTS
========================================================== */

const image = document.getElementById("galleryImage");

const caption = document.getElementById("caption");

const counter = document.getElementById("counter");

const dotsContainer = document.getElementById("dots");

const previous = document.getElementById("previous");

const next = document.getElementById("next");

/* ==========================================================
                    INDEX
========================================================== */

let current = 0;

/* ==========================================================
                    CREATE DOTS
========================================================== */

gallery.forEach((item,index)=>{

    const dot = document.createElement("span");

    dot.className = "dot";

    dot.dataset.index = index;

    dot.addEventListener("click",()=>{

        current = index;

        updateGallery();

    });

    dotsContainer.appendChild(dot);

});

/* ==========================================================
                    UPDATE
========================================================== */

function updateGallery(){

    image.style.opacity = 0;

    image.style.transform = "scale(.96)";

    setTimeout(()=>{

        image.src = gallery[current].image;

        caption.textContent = gallery[current].caption;

        counter.textContent =
        `${current+1} / ${gallery.length}`;

        document
        .querySelectorAll(".dot")
        .forEach(dot=>dot.classList.remove("active"));

        document
        .querySelectorAll(".dot")[current]
        .classList.add("active");

        image.style.opacity = 1;

        image.style.transform = "scale(1)";

    },180);

}

/* ==========================================================
                    NEXT
========================================================== */

function nextImage(){

    current++;

    if(current >= gallery.length){

        current = 0;

    }

    updateGallery();

}

/* ==========================================================
                    PREVIOUS
========================================================== */

function previousImage(){

    current--;

    if(current < 0){

        current = gallery.length - 1;

    }

    updateGallery();

}

/* ==========================================================
                    BUTTONS
========================================================== */

next.addEventListener("click",nextImage);

previous.addEventListener("click",previousImage);

/* ==========================================================
                    KEYBOARD
========================================================== */

document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowRight"){

        nextImage();

    }

    if(e.key==="ArrowLeft"){

        previousImage();

    }

});

/* ==========================================================
                    SWIPE
========================================================== */

let startX = 0;

let endX = 0;

image.addEventListener("touchstart",(e)=>{

    startX = e.changedTouches[0].screenX;

});

image.addEventListener("touchend",(e)=>{

    endX = e.changedTouches[0].screenX;

    if(startX-endX > 60){

        nextImage();

    }

    if(endX-startX > 60){

        previousImage();

    }

});

/* ==========================================================
                    PRELOAD
========================================================== */

gallery.forEach(item=>{

    const img = new Image();

    img.src = item.image;

});

/* ==========================================================
                    INIT
========================================================== */

updateGallery();