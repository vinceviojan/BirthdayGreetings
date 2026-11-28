const wishButton = document.querySelector(".wish");
const wishMessage = document.querySelector(".wish-message");
const confetti = document.querySelector(".confetti");
const gift = document.querySelector(".gift");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const colors = ["#ec7799", "#ffb13b", "#8652a5", "#22a99a", "#437dd4"];
let cleanup;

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
