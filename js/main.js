const openButton = document.querySelector("#open-surprise");
const hero = document.querySelector(".hero");
const bouquet = document.querySelector("#bouquet");

openButton.addEventListener("click", () => {
    hero.hidden = true;
    bouquet.hidden = false;

    bouquet.classList.add("is-visible");
});