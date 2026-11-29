const countdownPanel = document.querySelector(".countdown-panel");
const birthdayPage = document.querySelector("main");
const birthdayStart = Date.parse(countdownPanel.querySelector("time").dateTime);
const countdownUnits = [
  [countdownPanel.querySelector('[data-unit="days"]'), 86400],
  [countdownPanel.querySelector('[data-unit="hours"]'), 3600],
  [countdownPanel.querySelector('[data-unit="minutes"]'), 60],
  [countdownPanel.querySelector('[data-unit="seconds"]'), 1]
];

function updateCountdown() {
  const remaining = birthdayStart - Date.now();
  if (remaining <= 0) {
    countdownPanel.hidden = true;
    birthdayPage.hidden = false;
    return;
  }

  let seconds = Math.ceil(remaining / 1000);
  for (const [display, unit] of countdownUnits) {
    display.textContent = String(Math.floor(seconds / unit)).padStart(2, "0");
    seconds %= unit;
  }

  window.setTimeout(updateCountdown, remaining % 1000 || 1000);
}

updateCountdown();

const envelope = document.querySelector(".envelope");
const envelopeToggle = envelope.querySelector("summary");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let closingLetter;

document.querySelector(".open-letter").addEventListener("click", () => {
  closingLetter = undefined;
  envelope.classList.remove("is-closing");
  envelope.open = true;
});

envelopeToggle.addEventListener("click", async (event) => {
  if (!envelope.open || reducedMotion.matches) return;

  event.preventDefault();
  if (closingLetter) return;

  const closeRequest = {};
  closingLetter = closeRequest;
  const waitForAnimation = () => Promise.allSettled(
    envelope.getAnimations({ subtree: true }).map((animation) => animation.finished)
  );

  await waitForAnimation();
  if (closingLetter !== closeRequest) return;

  envelope.classList.add("is-closing");
  await waitForAnimation();
  if (closingLetter !== closeRequest) return;

  if (envelope.querySelector(".letter").contains(document.activeElement)) {
    envelopeToggle.focus({ preventScroll: true });
  }
  envelope.open = false;
  envelope.classList.remove("is-closing");
  closingLetter = undefined;
});

const wishButton = document.querySelector(".wish");
const wishMessage = document.querySelector(".wish-message");
const confetti = document.querySelector(".confetti");
const gift = document.querySelector(".gift");
const giftAudio = gift.querySelector("audio");
const colors = ["#ec7799", "#ffb13b", "#8652a5", "#22a99a", "#437dd4"];
let cleanup;

gift.querySelector("summary").addEventListener("click", () => {
  if (gift.open) {
    giftAudio.pause();
    return;
  }

  giftAudio.play().catch(() => {
    // The visible audio controls remain available if the browser blocks playback.
  });
});

wishButton.addEventListener("click", () => {
  wishMessage.textContent = "May your wish come true!";
  wishButton.textContent = "Celebrate again!";
  gift.hidden = false;

  if (reducedMotion.matches) return;

  const button = wishButton.getBoundingClientRect();
  const pieces = document.createDocumentFragment();
  confetti.style.setProperty("--origin-x", `${button.left + button.width / 2}px`);
  confetti.style.setProperty("--origin-y", `${button.top + button.height / 2}px`);

  for (let index = 0; index < 48; index++) {
    const piece = document.createElement("span");
    const spread = (Math.random() - 0.5) * Math.min(window.innerWidth, 520);

    piece.className = "confetti-piece";
    piece.style.setProperty("--color", colors[index % colors.length]);
    piece.style.setProperty("--spread", `${spread}px`);
    piece.style.setProperty("--drift", `${spread * 1.4}px`);
    piece.style.setProperty("--rise", `-${12 + Math.random() * 34}vh`);
    piece.style.setProperty("--spin", `${(Math.random() - 0.5) * 1000}deg`);
    pieces.append(piece);
  }

  confetti.replaceChildren(pieces);
  window.clearTimeout(cleanup);
  cleanup = window.setTimeout(() => confetti.replaceChildren(), 1250);
});
