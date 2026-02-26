// بازی سرعت واکنش
const reactionButton = document.getElementById("reaction-btn");
const reactionResetButton = document.getElementById("reaction-reset");
const lastReactionElement = document.getElementById("last-reaction");
const bestReactionElement = document.getElementById("best-reaction");
const reactionCountElement = document.getElementById("reaction-count");
const reactionInstructionElement = document.getElementById(
  "reaction-instruction"
);
const reactionMessageElement = document.getElementById("reaction-message");

let waitingForGreen = false;
let canClickForScore = false;
let startTime = 0;
let reactionTimeoutId = null;
let reactionCount = 0;
let bestReaction = null;

function resetState() {
  waitingForGreen = false;
  canClickForScore = false;
  clearTimeout(reactionTimeoutId);
  reactionTimeoutId = null;
  reactionButton.disabled = false;
  reactionButton.textContent = "برای شروع تست کلیک کن";
  reactionButton.classList.remove("btn-ready");
}

function startTest() {
  resetState();
  waitingForGreen = true;
  reactionInstructionElement.textContent =
    "صبر کن... وقتی دکمه سبز شد سریع کلیک کن!";
  reactionMessageElement.textContent =
    "اگر قبل از سبز شدن کلیک کنی، تست خراب می‌شود.";
  reactionButton.disabled = false;
  reactionButton.textContent = "منتظر بمان...";

  const delay = Math.random() * 3000 + 1000; // بین ۱ تا ۴ ثانیه

  reactionTimeoutId = setTimeout(() => {
    if (!waitingForGreen) return;
    waitingForGreen = false;
    canClickForScore = true;
    startTime = performance.now();
    reactionButton.textContent = "الان کلیک کن!";
    reactionButton.classList.add("btn-ready");
  }, delay);
}

function handleReactionClick() {
  // اگر هنوز منتظر سبز شدن هستیم
  if (waitingForGreen && !canClickForScore) {
    resetState();
    reactionInstructionElement.textContent =
      "زود کلیک کردی! دوباره روی دکمه برای شروع تست بعدی کلیک کن.";
    reactionMessageElement.textContent =
      "برای نتیجه‌ی درست باید صبر کنی تا دکمه سبز شود.";
    return;
  }

  // اگر زمان ثبت واکنش است
  if (canClickForScore) {
    const duration = Math.round(performance.now() - startTime);
    canClickForScore = false;
    reactionCount++;
    reactionCountElement.textContent = reactionCount.toString();
    lastReactionElement.textContent = `${duration} ms`;

    if (bestReaction === null || duration < bestReaction) {
      bestReaction = duration;
      bestReactionElement.textContent = `${bestReaction} ms`;
      reactionMessageElement.textContent = "عالی! رکورد جدید ثبت شد 🎉";
    } else {
      reactionMessageElement.textContent = "خوب بود، دوباره امتحان کن 🙂";
    }

    reactionInstructionElement.textContent =
      "برای تست بعدی دوباره روی دکمه کلیک کن.";
    reactionButton.textContent = "شروع تست بعدی";
    reactionButton.classList.remove("btn-ready");
    return;
  }

  // شروع یک تست جدید
  startTest();
}

reactionButton.addEventListener("click", handleReactionClick);

reactionResetButton.addEventListener("click", () => {
  resetState();
  reactionCount = 0;
  bestReaction = null;
  lastReactionElement.textContent = "-";
  bestReactionElement.textContent = "-";
  reactionCountElement.textContent = "0";
  reactionInstructionElement.textContent =
    "روی دکمه زیر کلیک کن، بعد منتظر شو سبز شود و بلافاصله کلیک کن.";
  reactionMessageElement.textContent =
    "وقتی دکمه سبز شد، هر چه سریع‌تر کلیک کنی امتیازت بهتر است (زمان بر حسب میلی‌ثانیه).";
});

