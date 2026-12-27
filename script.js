const revealButton = document.getElementById("reveal-button");
const intro = document.getElementById("intro");
const gift = document.getElementById("gift");

revealButton.addEventListener("click", () => {
    intro.classList.add("hidden");
    gift.classList.remove("hidden");
});