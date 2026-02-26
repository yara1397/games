// بازی حافظه عددی
const memLengthElement = document.getElementById("mem-length");
const memBestLengthElement = document.getElementById("mem-best-length");
const memAttemptsElement = document.getElementById("mem-attempts");
const memSequenceElement = document.getElementById("mem-sequence");
const memMessageElement = document.getElementById("mem-message");
const memInputElement = document.getElementById("mem-input");
const memSubmitButton = document.getElementById("mem-submit");
const memShowButton = document.getElementById("mem-show");
const memResetButton = document.getElementById("mem-reset");

let currentMemLength = 3;
let bestMemLength = 3;
let attempts = 0;
let currentSequence = "";
let canSubmit = false;

function generateRandomDigitString(length) {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += Math.floor(Math.random() * 10).toString();
  }
  return result;
}

function showNewSequence() {
  currentSequence = generateRandomDigitString(currentMemLength);
  canSubmit = false;
  memInputElement.value = "";

  memSequenceElement.textContent = `به این توالی دقت کن: ${currentSequence}`;
  memMessageElement.textContent =
    "چند ثانیه به توالی نگاه کن، بعد که پنهان شد آن را وارد کن.";

  setTimeout(() => {
    memSequenceElement.textContent =
      "حالا توالی را به خاطر بسپار و در کادر زیر وارد کن.";
    canSubmit = true;
    memInputElement.focus();
  }, 2000);
}

function updateMemoryStats() {
  memLengthElement.textContent = currentMemLength.toString();
  memBestLengthElement.textContent = bestMemLength.toString();
  memAttemptsElement.textContent = attempts.toString();
}

function handleMemSubmit() {
  if (!canSubmit || !currentSequence) {
    memMessageElement.textContent =
      "اول با کلیک روی «نمایش توالی» یک توالی جدید ببین.";
    return;
  }

  const value = memInputElement.value.trim();
  if (!value) {
    memMessageElement.textContent = "لطفاً توالی را وارد کن.";
    return;
  }

  attempts++;

  if (value === currentSequence) {
    memMessageElement.textContent =
      "عالی! توالی را درست به خاطر سپردی. طول توالی یک عدد بیشتر می‌شود.";
    currentMemLength++;
    if (currentMemLength > bestMemLength) {
      bestMemLength = currentMemLength;
    }
  } else {
    memMessageElement.textContent = `این بار درست نشد؛ توالی درست این بود: ${currentSequence}. دوباره امتحان کن.`;
    // اگر خواستی می‌توانی اینجا طول را کم هم بکنی، ولی فعلاً فقط ثابت می‌ماند
  }

  updateMemoryStats();
  canSubmit = false;
  currentSequence = "";
}

function resetMemoryGame() {
  currentMemLength = 3;
  bestMemLength = 3;
  attempts = 0;
  currentSequence = "";
  canSubmit = false;

  memSequenceElement.textContent =
    "برای شروع روی «نمایش توالی» کلیک کن؛ چند رقم برای چند ثانیه نشان داده می‌شود، سپس باید آن را وارد کنی.";
  memMessageElement.textContent =
    "اگر توالی را درست حدس بزنی، طول توالی یک رقم بیشتر می‌شود و حافظه‌ات بیشتر به چالش کشیده می‌شود.";
  memInputElement.value = "";
  updateMemoryStats();
}

memShowButton.addEventListener("click", showNewSequence);
memSubmitButton.addEventListener("click", handleMemSubmit);
memResetButton.addEventListener("click", resetMemoryGame);

memInputElement.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleMemSubmit();
  }
});

// راه‌اندازی اولیه
resetMemoryGame();

