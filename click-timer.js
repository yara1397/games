// بازی کلیک ۵ ثانیه‌ای
const CLICK_TEST_DURATION = 5; // ثانیه

const clickTimerStartButton = document.getElementById("click-timer-start");
const clickTimerResetButton = document.getElementById("click-timer-reset");
const clickAreaButton = document.getElementById("click-area");
const timerRemainingElement = document.getElementById("timer-remaining");
const clickCountElement = document.getElementById("click-count");
const clickBestElement = document.getElementById("click-best");
const clickTimerMessageElement = document.getElementById(
  "click-timer-message"
);

let clickCount = 0;
let bestClickCount = 0;
let remainingClickTime = CLICK_TEST_DURATION;
let clickTimerId = null;
let clickTestRunning = false;

function resetClickTestState() {
  clearInterval(clickTimerId);
  clickTimerId = null;
  clickTestRunning = false;
  clickCount = 0;
  remainingClickTime = CLICK_TEST_DURATION;

  clickCountElement.textContent = "0";
  timerRemainingElement.textContent = remainingClickTime.toString();
  clickTimerStartButton.disabled = false;
  clickAreaButton.disabled = true;
  clickTimerMessageElement.textContent =
    "روی «شروع تست ۵ ثانیه‌ای» کلیک کن و بعد در مدت ۵ ثانیه هر چه می‌توانی روی دکمه کلیک کن.";
}

function startClickTest() {
  if (clickTestRunning) return;

  clickTestRunning = true;
  clickCount = 0;
  remainingClickTime = CLICK_TEST_DURATION;

  clickCountElement.textContent = "0";
  timerRemainingElement.textContent = remainingClickTime.toString();
  clickTimerStartButton.disabled = true;
  clickAreaButton.disabled = false;

  clickTimerMessageElement.textContent =
    "شروع شد! در این ۵ ثانیه تا می‌توانی روی دکمه کلیک کن.";

  clearInterval(clickTimerId);
  clickTimerId = setInterval(() => {
    remainingClickTime--;
    timerRemainingElement.textContent = remainingClickTime.toString();

    if (remainingClickTime <= 0) {
      endClickTest();
    }
  }, 1000);
}

function endClickTest() {
  clearInterval(clickTimerId);
  clickTestRunning = false;
  clickTimerStartButton.disabled = false;
  clickAreaButton.disabled = true;

  if (clickCount > bestClickCount) {
    bestClickCount = clickCount;
    clickBestElement.textContent = bestClickCount.toString();
    clickTimerMessageElement.textContent = `زمان تموم شد! 🎉 تعداد کلیک‌های تو: ${clickCount} (رکورد جدید)`;
  } else {
    clickTimerMessageElement.textContent = `زمان تموم شد! تعداد کلیک‌های تو: ${clickCount}. سعی کن رکوردت را بهتر کنی.`;
  }
}

function handleClickArea() {
  if (!clickTestRunning) return;
  clickCount++;
  clickCountElement.textContent = clickCount.toString();
}

clickTimerStartButton.addEventListener("click", startClickTest);
clickTimerResetButton.addEventListener("click", resetClickTestState);
clickAreaButton.addEventListener("click", handleClickArea);

// راه‌اندازی اولیه
resetClickTestState();

