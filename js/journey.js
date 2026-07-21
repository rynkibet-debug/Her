/* ==========================================================================
                            JOURNEY.JS
========================================================================== */

/*
    DEV

    Handles:

    ✓ Timeline reveal

    ✓ Lazy loading images

    ✓ Soft parallax
*/

document.addEventListener("DOMContentLoaded",()=>{

    revealMemories();

    lazyImages();

    parallaxJourney();

});

/* ==========================================================
                    REVEAL
========================================================== */

function revealMemories(){

    const cards=document.querySelectorAll(".memory");

    const observer=new IntersectionObserver(

        entries=>{

            entries.forEach(entry=>{

                if(entry.isIntersecting){

                    entry.target.classList.add("show");

                }

            });

        },

        {

            threshold:.2

        }

    );

    cards.forEach(card=>{

        observer.observe(card);

    });

}

/* ==========================================================
                IMAGE LAZY LOADING
========================================================== */

function lazyImages(){

    const images=document.querySelectorAll("img[data-src]");

    const observer=new IntersectionObserver(

        entries=>{

            entries.forEach(entry=>{

                if(!entry.isIntersecting) return;

                const img=entry.target;

                img.src=img.dataset.src;

                img.removeAttribute("data-src");

                observer.unobserve(img);

            });

        },

        {

            rootMargin:"150px"

        }

    );

    images.forEach(img=>{

        observer.observe(img);

    });

}

/* ==========================================================
                PARALLAX
========================================================== */

function parallaxJourney(){

    const photos=document.querySelectorAll(".polaroid");

    window.addEventListener("scroll",()=>{

        const y=window.scrollY;

        photos.forEach((photo,index)=>{

            const speed=(index%2===0)?0.05:0.035;

            photo.style.transform=

            `translateY(${x*speed}px)`;

        });

    });

}