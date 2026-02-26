// بازی حدس عدد: 1 تا 50
const MIN_NUMBER = 1;
const MAX_NUMBER = 50;

const guessInput = document.getElementById("guess-input");
const guessButton = document.getElementById("guess-btn");
const newGameButton = document.getElementById("new-game-btn");
const guessCountElement = document.getElementById("guess-count");
const bestGuessElement = document.getElementById("best-guess");
const guessMessageElement = document.getElementById("guess-message");

let secretNumber = null;
let guessCount = 0;
let bestGuessCount = null;

function startNewSecret() {
  secretNumber =
    Math.floor(Math.random() * (MAX_NUMBER - MIN_NUMBER + 1)) + MIN_NUMBER;
  guessCount = 0;
  guessCountElement.textContent = "0";
  guessMessageElement.textContent =
    "یک عدد جدید انتخاب شد؛ حدس زدن را شروع کن!";
  guessInput.value = "";
  guessInput.focus();
}

function handleGuess() {
  const value = Number(guessInput.value);

  if (!value || value < MIN_NUMBER || value > MAX_NUMBER) {
    guessMessageElement.textContent =
      "لطفاً یک عدد معتبر بین ۱ تا ۵۰ وارد کن.";
    return;
  }

  guessCount++;
  guessCountElement.textContent = guessCount.toString();

  if (value === secretNumber) {
    guessMessageElement.innerHTML = `آفرین! عدد درست <strong>${secretNumber}</strong> بود. 👏`;

    if (bestGuessCount === null || guessCount < bestGuessCount) {
      bestGuessCount = guessCount;
      bestGuessElement.textContent = bestGuessCount.toString();
    }

    // بعد از حدس درست، یک عدد جدید انتخاب می‌کنیم
    setTimeout(startNewSecret, 1200);
  } else if (value < secretNumber) {
    guessMessageElement.textContent = "عدد مخفی بزرگ‌تر از حدس تو است.";
  } else {
    guessMessageElement.textContent = "عدد مخفی کوچک‌تر از حدس تو است.";
  }

  guessInput.focus();
  guessInput.select();
}

guessButton.addEventListener("click", handleGuess);
newGameButton.addEventListener("click", startNewSecret);

guessInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleGuess();
  }
});

// شروع اولیه بازی
startNewSecret();

