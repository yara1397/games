// بازی حدس رنگ
const colorScoreElement = document.getElementById("color-score");
const colorBestElement = document.getElementById("color-best");
const colorRoundsElement = document.getElementById("color-rounds");
const colorInstructionElement = document.getElementById("color-instruction");
const colorMessageElement = document.getElementById("color-message");
const colorNewRoundButton = document.getElementById("color-new-round");
const colorResetButton = document.getElementById("color-reset");

const colorButtons = Array.from(
  document.querySelectorAll("[data-color]")
);

const COLORS = ["red", "green", "blue", "yellow"];
const COLOR_NAMES_FA = {
  red: "قرمز",
  green: "سبز",
  blue: "آبی",
  yellow: "زرد",
};

let targetColor = null;
let colorScore = 0;
let colorBestScore = 0;
let colorRounds = 0;
let roundActive = false;

function startNewColorRound() {
  targetColor = COLORS[Math.floor(Math.random() * COLORS.length)];
  colorRounds++;
  colorRoundsElement.textContent = colorRounds.toString();
  roundActive = true;

  colorInstructionElement.textContent = `یک رنگ انتخاب شد؛ روی دکمه با رنگ «${COLOR_NAMES_FA[targetColor]}» کلیک کن.`;
  colorMessageElement.textContent =
    "اگر درست حدس بزنی امتیازت زیاد می‌شود، اگر اشتباه کنی یک امتیاز از دست می‌دهی.";
}

function handleColorClick(event) {
  if (!roundActive || !targetColor) return;

  const chosenColor = event.currentTarget.dataset.color;

  if (chosenColor === targetColor) {
    colorScore++;
    colorMessageElement.textContent = "آفرین! درست حدس زدی 🎉 روی «رنگ جدید» کلیک کن.";
  } else {
    colorScore = Math.max(0, colorScore - 1);
    colorMessageElement.textContent = `اشتباه بود؛ رنگ درست «${COLOR_NAMES_FA[targetColor]}» بود. دوباره امتحان کن.`;
  }

  colorScoreElement.textContent = colorScore.toString();

  if (colorScore > colorBestScore) {
    colorBestScore = colorScore;
    colorBestElement.textContent = colorBestScore.toString();
  }

  roundActive = false;
  targetColor = null;
  colorInstructionElement.textContent =
    "روی «رنگ جدید» کلیک کن تا یک رنگ دیگر انتخاب شود.";
}

function resetColorGame() {
  colorScore = 0;
  colorBestScore = 0;
  colorRounds = 0;
  targetColor = null;
  roundActive = false;

  colorScoreElement.textContent = "0";
  colorBestElement.textContent = "0";
  colorRoundsElement.textContent = "0";
  colorInstructionElement.textContent =
    "یک رنگ مخفی انتخاب شده؛ روی دکمه با رنگ درست کلیک کن.";
  colorMessageElement.textContent =
    "روی «رنگ جدید» کلیک کن تا یک رنگ انتخاب شود، بعد حدس بزن کدام دکمه رنگ درست را نشان می‌دهد.";
}

colorButtons.forEach((btn) =>
  btn.addEventListener("click", handleColorClick)
);
colorNewRoundButton.addEventListener("click", startNewColorRound);
colorResetButton.addEventListener("click", resetColorGame);

// راه‌اندازی اولیه
resetColorGame();

