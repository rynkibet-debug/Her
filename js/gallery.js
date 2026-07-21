

const gallery = [

{
    image:"images/gallery/image1.jpg",
    caption:"Her."
},

{
    image:"images/gallery/image2.jpg",
    caption:"night walks."
},

{
    image:"images/gallery/image3.jpg",
    caption:"She feels a spark (between balls)."
},

{
    image:"images/gallery/image4.jpg",
    caption:"Ryann being Ryann(looks oldie)."
},

{
    image:"images/gallery/image5.jpg",
    caption:"Two pretty butt-erflies."
},

{
    image:"images/gallery/image6.jpg",
    caption:"Photophic final boss."
},

{
    image:"images/gallery/image7.jpg",
    caption:"Only we know what happened a few minutes ago."
},

{
    image:"images/gallery/image8.jpg",
    caption:"Tried Borewhores ama zilikuwa zinaitwa?."
},

{
    image:"images/gallery/image9.jpg",
    caption:"Natural Matching tattoo."
},

{
    image:"images/gallery/image10.jpg",
    caption:"Natural matching tattoo."
},

{
    image:"images/gallery/image11.jpg",
    caption:"That big ass forehead."
},

{
    image:"images/gallery/image12.jpg",
    caption:"#ALL PUSSY MATTER"
}

];

/* ========================================================== */

const image = document.getElementById("galleryImage");

const caption = document.getElementById("caption");

const counter = document.getElementById("counter");

const dotsContainer = document.getElementById("dots");

const previous = document.getElementById("previous");

const next = document.getElementById("next");

/* =========================================================*/

let current = 0;

/* ========================================================= */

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

/* ========================================================== */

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

/* ========================================================== */

function nextImage(){

    current++;

    if(current >= gallery.length){

        current = 0;

    }

    updateGallery();

}

/* ========================================================= */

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