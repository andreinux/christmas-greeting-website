
const letterButton = document.querySelector("#letter-button");
const letterSection = document.querySelector("#letter");

// We'll trigger the button after the bouquet animation finishes.

letterButton.addEventListener("click", () => {
    letterSection.scrollIntoView({
        behavior: "smooth"
    });
});
