const yesButton = document.getElementById("yes");
const noButton = document.getElementById("no");

const proposalCard = document.getElementById("proposalCard");
const finalScreen = document.getElementById("finalScreen");

const messageOne = document.querySelector(".message-one");
const messageTwo = document.querySelector(".message-two");
const messageThree = document.querySelector(".message-three");

const celebration = document.getElementById("celebration");


/* =========================================
   CONFETTI
   ========================================= */

function createConfetti() {

    const colors = [
        "#ff4d88",
        "#ff8fb3",
        "#ffd166",
        "#ffffff",
        "#c77dff"
    ];

    for (let i = 0; i < 80; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left =
            Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;

        celebration.appendChild(piece);
    }
}


/* =========================================
   FLOATING HEARTS
   ========================================= */

function createHearts() {

    const hearts = [
        "❤️",
        "💗",
        "💕",
        "💖",
        "💘"
    ];

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("div");

        heart.classList.add("floating-heart");

        heart.textContent =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left =
            Math.random() * 100 + "%";

        heart.style.animationDelay =
            Math.random() * 2 + "s";

        heart.style.fontSize =
            18 + Math.random() * 25 + "px";

        celebration.appendChild(heart);
    }
}


/* =========================================
   NO BUTTON
   ========================================= */

noButton.addEventListener("mouseenter", moveNoButton);

function moveNoButton() {

    const maxX = 150;
    const maxY = 100;

    const x =
        Math.random() * (maxX * 2) - maxX;

    const y =
        Math.random() * (maxY * 2) - maxY;

    noButton.style.transform =
        `translate(${x}px, ${y}px)`;
}


/* =========================================
   YES BUTTON
   ========================================= */

yesButton.addEventListener("click", () => {

    /* =====================================
       START CELEBRATION
       ===================================== */

    createConfetti();
    createHearts();


    /* =====================================
       HIDE ORIGINAL PROPOSAL
       ===================================== */

    proposalCard.style.display = "none";


    /* =====================================
       WAIT FOR CELEBRATION
       ===================================== */

    setTimeout(() => {

        // Fade into the dark final screen
        finalScreen.classList.add("active");


        /* =================================
           MESSAGE 1
           ================================= */

        setTimeout(() => {

            messageOne.classList.add("show");

        }, 2500);


        /* =================================
           MESSAGE 2
           ================================= */

        setTimeout(() => {

            messageOne.classList.remove("show");

            setTimeout(() => {

                messageTwo.classList.add("show");

            }, 1000);

        }, 5500);


        /* =================================
           MESSAGE 3
           ================================= */

        setTimeout(() => {

            messageTwo.classList.remove("show");

            setTimeout(() => {

                messageThree.classList.add("show");

            }, 1000);

        }, 8500);

    }, 2500);

});