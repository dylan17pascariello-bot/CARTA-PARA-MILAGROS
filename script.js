function startJourney() {
    const space = document.getElementById("space");
    createFlowerParticles();
    space.style.pointerEvents = "none";
    space.classList.add("zoom");

    setTimeout(() => {
        space.classList.remove("zoom");

        document.getElementById("flower").style.display = "none";
        document.getElementById("message").style.display = "none";

        document.querySelectorAll(".planet").forEach(planet => {
            planet.style.display = "none";
        });

        const letter = document.getElementById("letter");
        letter.classList.add("show");

        // Permitimos tocar la carta
        letter.style.pointerEvents = "auto";

    }, 3000);
}


function openLetter() {

    const cover = document.querySelector(".letter-cover");
    const inside = document.querySelector(".letter-inside");

    cover.style.display = "none";
    inside.style.display = "block";

}
// =========================
// ESTRELLAS ADICIONALES
// =========================

const space = document.getElementById("space");

for (let i = 0; i < 70; i++) {
    const star = document.createElement("div");

    star.classList.add("star");

    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";

    const size = Math.random() * 2.5 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.animationDelay =
        Math.random() * 2 + "s";

    space.appendChild(star);
}
// =========================
// PARTÍCULAS DE LA FLOR
// =========================

function createFlowerParticles() {

    const flower = document.getElementById("flower");

    const rect = flower.getBoundingClientRect();

    for (let i = 0; i < 18; i++) {

        const particle = document.createElement("div");

        particle.classList.add("flower-particle");

        particle.style.left =
            rect.left + rect.width / 2 + "px";

        particle.style.top =
            rect.top + rect.height / 2 + "px";

        const angle = Math.random() * Math.PI * 2;
        const distance = 50 + Math.random() * 100;

        particle.style.setProperty(
            "--x",
            Math.cos(angle) * distance + "px"
        );

        particle.style.setProperty(
            "--y",
            Math.sin(angle) * distance + "px"
        );

        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, 1200);
    }
}