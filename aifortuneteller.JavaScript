const fortunes = [
  "✨ You will find joy in unexpected places.",
  "🌙 A mystery will soon be revealed to you.",
  "💎 Hard work will bring surprising rewards.",
  "🔥 Passion will lead you to your next adventure.",
  "🌈 A new friendship will light up your path.",
  "🌸 Change is coming — embrace it with courage."
];

const crystalBall = document.getElementById("crystalBall");
const revealBtn = document.getElementById("revealBtn");
const fortuneText = document.getElementById("fortuneText");

revealBtn.addEventListener("click", () => {
  // Start animation
  crystalBall.classList.add("active");
  fortuneText.style.opacity = 0;
  revealBtn.disabled = true;

  // Simulate “thinking” delay
  setTimeout(() => {
    const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
    fortuneText.textContent = randomFortune;
    fortuneText.style.opacity = 1;
    crystalBall.classList.remove("active");
    revealBtn.disabled = false;
  }, 2000);
});
