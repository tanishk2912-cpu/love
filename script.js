const messages = [
  "💖 Happy Valentine’s Day",
  "🌸 You make my days brighter",
  "😊 Your smile means more than you know",
  "✨ I’m really lucky to have you",
  "❤️ This is just the beginning…"
];

let current = 0;
let startX = 0;
let isDragging = false;

function unlock() {
  document.getElementById("swipeBox").classList.remove("hidden");
  document.getElementById("swipeText").textContent = messages[0];
  swipeText.textContent = messages[0]
}

const swipeBox = document.getElementById("swipeBox");
const swipeText = document.getElementById("swipeText");
const finalSection = document.getElementById("final");

/* ---------- TOUCH (MOBILE) ---------- */
swipeBox.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

swipeBox.addEventListener("touchend", e => {
  handleSwipe(startX, e.changedTouches[0].clientX);
});

/* ---------- MOUSE (DESKTOP) ---------- */
swipeBox.addEventListener("mousedown", e => {
  startX = e.clientX;
  isDragging = true;
});

swipeBox.addEventListener("mouseup", e => {
  if (!isDragging) return;
  handleSwipe(startX, e.clientX);
  isDragging = false;
});

/* ---------- SWIPE LOGIC ---------- */
function handleSwipe(start, end) {
  let diff = start - end;

  if (Math.abs(diff) < 60) return;

  if (diff > 0 && current < messages.length - 1) {
    // Swipe LEFT → next message
    current++;
    swipeText.textContent = messages[current];
  }

  if (diff < 0 && current > 0) {
    // Swipe RIGHT → previous message
    current--;
    swipeText.textContent = messages[current];
  }

  // Last message hint only (NO scroll)
  if (current === messages.length - 1) {
    const hint = document.getElementById("scrollHint");
    hint.textContent = "⬇ Scroll down 💕";
    hint.classList.add("scroll-hint");
  }
}




/* ---------- FLOATING HEARTS ---------- */
const hearts = document.querySelector(".hearts");

setInterval(() => {
  const heart = document.createElement("span");
  heart.textContent = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 4 + Math.random() * 3 + "s";
  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), 7000);
}, 600);
window.addEventListener("scroll", () => {
  const finalSection = document.getElementById("final");
  const triggerPoint = finalSection.offsetTop - window.innerHeight + 100;

  if (window.scrollY > triggerPoint) {
    finalSection.classList.remove("hidden");
  }
});

