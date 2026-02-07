console.log("SCRIPT LOADED");

/* =========================
   BASIC ELEMENTS
========================= */
const modal = document.getElementById("modal");
const body = document.getElementById("modal-body");
const bgMusic = document.getElementById("bgMusic");
let musicStarted = false;

/* =========================
   TYPING EFFECT
========================= */
function typeText(el, text, speed = 40) {
  el.innerHTML = "";
  let i = 0;
  const typing = setInterval(() => {
    el.innerHTML += text.charAt(i);
    i++;
    if (i === text.length) clearInterval(typing);
  }, speed);
}

/* =========================
   SILENT MEMORIES TEXT
========================= */
const memoryLines = [
  "This was our first photo, taken without planning—yet it became the beginning of everything in my heart.",
  'In this moment,I wasn’t posing for the camera…I was just looking at you.',
  "This became my favorite, because it feels the most like us.",
  "Our last day of college, but not the last day of choosing each other.",
  "When I see this, I don’t think of now—I think of a future I want just like this.",
  "Again and again, in every phase, I choose you."
];

/* =========================
   MODAL LOGIC
========================= */
function openModal(type) {
  modal.classList.remove("hidden");
  document.body.classList.add("modal-open");

  if (type === "love") {
    body.innerHTML = `<h2>My Love ❤️</h2><p id="typing"></p>`;
    setTimeout(() => {
      typeText(
        document.getElementById("typing"),
        "You are happiness to me, the butterflies in my chest that never fade, and every time I think of you my heart feels lighter, calmer, and full. You are the person who came into my life and slowly became my favorite thought, and without trying you became someone my heart feels safe with. Even though we are in a long-distance love, I feel you close to me in ways I can’t explain—a call, a chat, a simple message, or even just your smile is enough to make my whole day better. When I wasn’t okay and life felt heavy, you didn’t leave; you stayed quietly, gently, honestly, and that means more to me than words can ever say. This love isn’t loud, it’s deep—it lives in late thoughts, silent prayers, and in the way my heart always looks for you. I promise you this: no matter the distance, no matter the situation, I will always be with you, not just in words but in my heart every day. What I hope for the future is simple—more moments with you, more laughs, more closeness, and a life where distance is just a memory. This is not just a message, this is my truth, this is my heart choosing you—always you. ❤️");
    }, 300);
  }

  if (type === "memories") {
    body.innerHTML = `
      <h2>Silent Memories 🌙</h2>
      <div class="slider">
        <div class="slides" id="slides">
          <img src="images/photo1.jpg">
          <img src="images/photo2.jpg">
          <img src="images/photo3.jpg">
          <img src="images/photo4.jpg">
          <img src="images/photo5.jpg">
          <img src="images/photo6.jpg">
        </div>
      </div>
      <div id="memoryText" class="memory-text"></div>
    `;
    currentSlide = 0;
    startAutoSlide();
    updateMemoryText();
  }

  if (type === "calls") {
    body.innerHTML = `<h2>Our Calls 📞</h2><p id="typing"></p>`;
    setTimeout(() => {
      typeText(
        document.getElementById("typing"),
        "Our calls happened all the time, without a plan or a schedule, because talking to you never felt like something I needed a reason for. We talked a lot, about everything and nothing, and every conversation left me happier than before. Your voice had a way of making me smile instantly, even on days when my emotions felt heavy, and somehow you always reached the part of me that needed comfort the most. Many times I didn’t want to end the call, and sometimes I even fell asleep hearing you, holding onto that happiness for a little longer. Those calls quietly healed my emotional side, turning tired thoughts into calm ones, and over time they became more than just conversations — they became a feeling of happiness I didn’t want to lose.");
    }, 300);
  }

  if (type === "letter") {
    body.innerHTML = `<h2>My Love Letter ✉️</h2><p id="typing"></p>`;
    setTimeout(() => {
      typeText(
        document.getElementById("typing"),
        "I never really wrote you a letter before; I only sent you small love messages, hoping you’d feel what I couldn’t always say out loud. Somewhere in those texts, I started falling for you, slowly and honestly, and this is my way of telling you that my feelings were real from the beginning. I fell in love with your care, your voice, your honesty, your boldness, and the strength of your character — the way you stayed true to yourself and to me. Being with you made me stronger and happier in ways I didn’t expect, and even on days when I don’t explain everything, my heart knows where it belongs. This letter is my quiet promise, my thank you, and my choice — no matter what comes our way, remember this: I am always with you.");
    }, 300);
  }
}

function closeModal() {
  modal.classList.add("hidden");
  document.body.classList.remove("modal-open");
}

/* =========================
   BACKGROUND MUSIC
========================= */
function startBackgroundMusic() {
  if (!bgMusic || musicStarted) return;

  bgMusic.volume = 0;
  bgMusic.play().catch(() => {});
  musicStarted = true;

  let vol = 0;
  const fade = setInterval(() => {
    vol += 0.02;
    if (vol >= 0.4) {
      bgMusic.volume = 0.4;
      clearInterval(fade);
    } else {
      bgMusic.volume = vol;
    }
  }, 200);
}

["click", "scroll", "touchstart"].forEach(event => {
  document.addEventListener(event, startBackgroundMusic, { once: true });
});

/* =========================
   SLIDER LOGIC
========================= */
let currentSlide = 0;
let slideInterval;

function nextSlide() {
  const slides = document.getElementById("slides");
  if (!slides) return;
  currentSlide = (currentSlide + 1) % slides.children.length;
  slides.style.transform = `translateX(-${currentSlide * 100}%)`;
  updateMemoryText();
}

function startAutoSlide() {
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 3000);
}

function updateMemoryText() {
  const textEl = document.getElementById("memoryText");
  if (!textEl) return;
  textEl.innerText = memoryLines[currentSlide];
  textEl.classList.remove("memory-text");
  void textEl.offsetWidth;
  textEl.classList.add("memory-text");
}

/* =========================
   PHOTO STYLE TOGGLE
========================= */
// ✅ MAKE TOGGLE FUNCTION GLOBAL
window.togglePhotoStyle = function () {
  console.log("MODE TOGGLED");

  if (document.body.classList.contains("dark-mode")) {
    document.body.classList.remove("dark-mode");
    document.body.classList.add("light-mode");
  } else {
    document.body.classList.remove("light-mode");
    document.body.classList.add("dark-mode");
  }
};


// 🔥 FORCE SHOW ALL CARDS (FIX FOR BLANK PAGE)
window.addEventListener("load", () => {
  document.querySelectorAll(".hidden-card").forEach(card => {
    card.classList.add("show-card");
  });
});

function enterStory() {
  console.log("ENTER STORY CLICKED");

  // Hide intro button only (keep title)
  const introBtn = document.querySelector(".like-btn");
  if (introBtn) introBtn.style.display = "none";

  // Show story container
  const story = document.getElementById("story");
  story.classList.remove("hidden");

  // Force reflow
  void story.offsetHeight;

  const cards = story.querySelectorAll(".hidden-card");

  // FIRST CARD slides up under title
  if (cards[0]) {
    setTimeout(() => {
      cards[0].classList.add("show-card");
    }, 200);
  }

  // Remaining cards appear one by one
  cards.forEach((card, index) => {
    if (index === 0) return;
    setTimeout(() => {
      card.classList.add("show-card");
    }, 600 + index * 400);
  });
}

function enterStory() {
  console.log("ENTER STORY CLICKED");

  // Hide intro
  const intro = document.getElementById("introBtn");
  if (intro) intro.style.display = "none";

  // Show story container
  const story = document.getElementById("story");
  story.classList.remove("hidden");

  // IMPORTANT: force reflow so CSS applies
  void story.offsetHeight;

  // Reveal cards one by one
  const cards = story.querySelectorAll(".hidden-card");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("show-card");
    }, index * 400);
  });
}


  