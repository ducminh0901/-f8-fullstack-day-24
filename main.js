const cards = [
    {
        name: "Anna",
        age: 21,
        img: "./img/img-1.jpg",
    },
    {
        name: "Jennie",
        age: 20,
        img: "./img/img-2.jpg",
    },
    {
        name: "Lucy",
        age: 23,
        img: "./img/img-3.jpg",
    },
    {
        name: "Bella",
        age: 22,
        img: "./img/img-4.jpg",
    },
    {
        name: "Alice",
        age: 24,
        img: "./img/img-5.jpg",
    },
];

function renderCards(cards) {
    const cardsElement = document.querySelector(".cards");
    const cardItem = cards
        .map((card, index) => {
            const isLast = index === cards.length - 1;
            return `<div class="card ${isLast ? "active-card" : ""}">
                        <img src="${card.img}" alt="" />
                        <h2 class="card-info">${card.name}, ${card.age}</h2>
                    </div>`;
        })
        .join("");
    cardsElement.innerHTML = cardItem;
}
renderCards(cards);

let isDragging = false;
let startX = 0;
let touchX = 0;

const cardWrap = document.querySelector(".cards");
const dislike = document.querySelector(".disliked-icon");
const like = document.querySelector(".liked-icon");

function handleMouseDown(e) {
    e.preventDefault();
    const currentCard = cardWrap.querySelector(".active-card");
    if (!currentCard) return;
    if (!currentCard.contains(e.target)) return;

    isDragging = true;
    startX = e.clientX ?? e.touches[0].clientX;
    currentCard.style.transition = "none";
}
function handleMouseMove(e) {
    if (!isDragging) return;
    const currentCard = cardWrap.querySelector(".active-card");
    if (!currentCard) return;

    touchX = e.clientX ?? e.touches[0].clientX;
    const distanceX = touchX - startX;
    currentCard.style.transform = `translate(${distanceX}px) rotate(${
        distanceX * 0.1
    }deg) `;
    if (distanceX > 0) {
        like.classList.add("active");
        dislike.classList.remove("active");

        currentCard.style.border = "4px solid #4caf50";
    } else if (distanceX < 0) {
        dislike.classList.add("active");
        like.classList.remove("active");

        currentCard.style.border = "4px solid #f44336";
    } else {
        like.classList.remove("active");
        dislike.classList.remove("active");
    }

    currentCard.style.opacity = Math.max(1 - Math.abs(distanceX) / 200, 0);
}
function handleMouseUp(e) {
    if (!isDragging) return;
    isDragging = false;

    const currentCard = cardWrap.querySelector(".active-card");
    if (!currentCard) return;

    if (touchX === 0) return;
    const distanceX = touchX - startX;

    like.classList.remove("active");
    dislike.classList.remove("active");

    if (Math.abs(distanceX) <= 100) {
        currentCard.style.transition = "0.3s";
        currentCard.style.transform = `translateX(0) rotate(0deg)`;
        currentCard.style.opacity = 1;

        currentCard.style.border = "none";
    } else {
        currentCard.style.transition = "0.5s";
        const direction = distanceX > 0 ? 1 : -1;
        currentCard.style.transform = `translateX(${
            direction * 1000
        }px) rotate(${direction * 45}deg)`;
        currentCard.style.opacity = 0;

        setTimeout(() => {
            cards.pop();
            renderCards(cards);
        }, 500);
    }

    touchX = 0;
}

function swipeCard(direction) {
    const currentCard = cardWrap.querySelector(".active-card");
    if (!currentCard) return;

    currentCard.style.transition = "0.5s";
    currentCard.style.transform = `translateX(${direction * 1000}px) rotate(${
        direction * 45
    }deg)`;
    currentCard.style.opacity = 0;
    setTimeout(() => {
        cards.pop();
        renderCards(cards);
    }, 500);
}

like.addEventListener("click", () => {
    swipeCard(1);
});

dislike.addEventListener("click", () => {
    swipeCard(-1);
});

cardWrap.addEventListener("mousedown", handleMouseDown);
document.addEventListener("mousemove", handleMouseMove);
document.addEventListener("mouseup", handleMouseUp);

cardWrap.addEventListener("touchstart", handleMouseDown);
document.addEventListener("touchmove", handleMouseMove);
document.addEventListener("touchend", handleMouseUp);
