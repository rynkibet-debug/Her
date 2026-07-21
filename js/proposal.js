/* ==========================================================================
                            PROPOSAL.JS
========================================================================== */

document.addEventListener("DOMContentLoaded",()=>{

    proposal();

});

function proposal(){

    const yes=

    document.getElementById("yesBtn");

    const absolute=

    document.getElementById("absolutelyBtn");

    const celebration=

    document.getElementById("celebration");

    const continueBtn=

    document.getElementById("continueHome");

    if(!yes) return;

    function accepted(){

        document.body.classList.add("fade-to-light");

        celebration.classList.remove("hidden");

        launchCelebration();

        setTimeout(()=>{

            celebration.scrollIntoView({

                behavior:"smooth"

            });

        },500);

    }

    yes.addEventListener("click",accepted);

    absolute.addEventListener("click",accepted);

    continueBtn?.addEventListener("click",()=>{

        document

        .getElementById("home")

        .scrollIntoView({

            behavior:"smooth"

        });

    });

}

/* ==========================================================
                CELEBRATION START
========================================================== */

function launchCelebration(){

    document.dispatchEvent(

        new Event("celebrate")

    );

}