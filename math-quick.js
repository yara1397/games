// بازی جمع سریع
const mathCorrectElement = document.getElementById("math-correct");
const mathWrongElement = document.getElementById("math-wrong");
const mathBestStreakElement = document.getElementById("math-best-streak");
const mathQuestionElement = document.getElementById("math-question");
const mathMessageElement = document.getElementById("math-message");
const mathAnswerInput = document.getElementById("math-answer");
const mathSubmitButton = document.getElementById("math-submit");
const mathNewButton = document.getElementById("math-new");
const mathResetButton = document.getElementById("math-reset");

let currentA = null;
let currentB = null;
let mathCorrect = 0;
let mathWrong = 0;
let mathBestStreak = 0;
let currentStreak = 0;
let hasActiveQuestion = false;

function generateNewQuestion() {
  currentA = Math.floor(Math.random() * 20) + 1; // 1 تا 20
  currentB = Math.floor(Math.random() * 20) + 1;
  mathQuestionElement.textContent = `حاصل ${currentA} + ${currentB} چند می‌شود؟`;
  hasActiveQuestion = true;
  mathAnswerInput.value = "";
  mathAnswerInput.focus();
}

function updateMathStats() {
  mathCorrectElement.textContent = mathCorrect.toString();
  mathWrongElement.textContent = mathWrong.toString();
  mathBestStreakElement.textContent = mathBestStreak.toString();
}

function handleMathSubmit() {
  if (!hasActiveQuestion || currentA === null || currentB === null) {
    mathMessageElement.textContent =
      "اول روی «سوال جدید» کلیک کن تا یک سوال برایت نمایش داده شود.";
    return;
  }

  const userAnswer = Number(mathAnswerInput.value);

  if (!Number.isFinite(userAnswer)) {
    mathMessageElement.textContent = "لطفاً یک عدد وارد کن.";
    return;
  }

  const correctAnswer = currentA + currentB;

  if (userAnswer === correctAnswer) {
    mathCorrect++;
    currentStreak++;
    if (currentStreak > mathBestStreak) {
      mathBestStreak = currentStreak;
    }
    mathMessageElement.textContent =
      "آفرین! پاسخ درست بود. برای سوال بعدی «سوال جدید» را بزن.";
  } else {
    mathWrong++;
    currentStreak = 0;
    mathMessageElement.textContent = `اشتباه شد؛ پاسخ درست ${correctAnswer} بود. دوباره تلاش کن.`;
  }

  updateMathStats();
  hasActiveQuestion = false;
}

function resetMathGame() {
  mathCorrect = 0;
  mathWrong = 0;
  mathBestStreak = 0;
  currentStreak = 0;
  currentA = null;
  currentB = null;
  hasActiveQuestion = false;

  mathQuestionElement.textContent =
    "روی «سوال جدید» کلیک کن تا یک سوال جمع به تو نشان داده شود.";
  mathMessageElement.textContent =
    "سوال‌ها از نوع جمع دو عدد کوچک هستند تا تمرین خوبی برای سرعت عمل در محاسبه باشند.";
  mathAnswerInput.value = "";
  updateMathStats();
}

mathSubmitButton.addEventListener("click", handleMathSubmit);
mathNewButton.addEventListener("click", generateNewQuestion);
mathResetButton.addEventListener("click", resetMathGame);

mathAnswerInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleMathSubmit();
  }
});

// راه‌اندازی اولیه
resetMathGame();

