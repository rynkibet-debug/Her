/* ==========================================================================
                                MAIN.JS
                    GLOBAL WEBSITE CONTROLLER
   ========================================================================== */

/*
    DEV NOTES

    This file handles:

    ✓ Scroll reveal

    ✓ Navigation dots

    ✓ Music prompt

    ✓ Secret moon

    ✓ Smooth scrolling

    ✓ Initial setup

    Section-specific logic stays inside
    its own JS file.
*/

document.addEventListener("DOMContentLoaded", () => {

    revealElements();

    navigation();

    musicPrompt();

    moonSecret();

    smoothButtons();

});

/* ==========================================================================
                            SCROLL REVEAL
   ========================================================================== */

function revealElements() {

    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            });

        },

        {

            threshold: .15

        }

    );

    elements.forEach(el => observer.observe(el));

}

/* ==========================================================================
                        ACTIVE NAVIGATION
   ========================================================================== */

function navigation() {

    const sections = document.querySelectorAll("section");

    const dots = document.querySelectorAll(".chapter-nav a");

    if (!sections.length || !dots.length) return;

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                dots.forEach(dot =>

                    dot.classList.remove("active")

                );

                const index = [...sections].indexOf(entry.target);

                if (dots[index])

                    dots[index].classList.add("active");

            });

        },

        {

            threshold: .55

        }

    );

    sections.forEach(section =>

        observer.observe(section)

    );

}

/* ==========================================================================
                        MUSIC PROMPT
   ========================================================================== */

function musicPrompt() {

    const prompt = document.getElementById("musicPrompt");

    const audio = document.getElementById("bgMusic");

    const play = document.getElementById("playMusic");

    const skip = document.getElementById("skipMusic");

    if (!prompt) return;

    setTimeout(() => {

        prompt.classList.add("active");

    }, 1200);

    play?.addEventListener("click", () => {

        audio.play();

        prompt.classList.remove("active");

    });

    skip?.addEventListener("click", () => {

        prompt.classList.remove("active");

    });

}

/* ==========================================================================
                        SECRET MOON
   ========================================================================== */

function moonSecret() {

    const moon = document.getElementById("moonButton");

    const message = document.getElementById("moonMessage");

    if (!moon || !message) return;

    moon.addEventListener("click", () => {

        message.classList.toggle("show");

    });

}

/* ==========================================================================
                        BEGIN BUTTON
   ========================================================================== */

function smoothButtons() {

    const begin = document.getElementById("beginButton");

    if (!begin) return;

    begin.addEventListener("click", () => {

        document.getElementById("journey")

            .scrollIntoView({

                behavior: "smooth"

            });

    });

}

/* ==========================================================================
                        SMALL HELPERS
   ========================================================================== */

const $ = selector =>

    document.querySelector(selector);

const $$ = selector =>

    document.querySelectorAll(selector);