
const letterButton = document.querySelector("#letter-button");
const letterSection = document.querySelector("#letter");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// Reveal the letter button after the bouquet is complete.

const revealDelay = reducedMotion ? 100 : 10000;

window.setTimeout(() => {
    letterButton.hidden = false;
}, revealDelay);


// Open the letter.

letterButton.addEventListener("click", () => {

    letterSection.hidden = false;

    letterSection.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
    });

});
