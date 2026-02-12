const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const message = document.getElementById("message");
const music = document.getElementById("bgMusic");

// No button palabe
noBtn.addEventListener("mouseover", function () {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

// Yes click
yesBtn.addEventListener("click", function () {

    music.play(); // music start

    message.innerHTML = "Yayyyy 💖 You just made me the happiest person alive! Forever mine ❤️";

    createConfetti();
});

// Simple Confetti
function createConfetti() {
    for (let i = 0; i < 50; i++) {
        let confetti = document.createElement("div");
        confetti.style.position = "fixed";
        confetti.style.width = "10px";
        confetti.style.height = "10px";
        confetti.style.backgroundColor = "#" + Math.floor(Math.random()*16777215).toString(16);
        confetti.style.left = Math.random() * window.innerWidth + "px";
        confetti.style.top = "-10px";
        confetti.style.borderRadius = "50%";
        confetti.style.zIndex = "999";

        document.body.appendChild(confetti);

        let fall = setInterval(() => {
            confetti.style.top = parseInt(confetti.style.top) + 5 + "px";
            if (parseInt(confetti.style.top) > window.innerHeight) {
                clearInterval(fall);
                confetti.remove();
            }
        }, 20);
    }
}