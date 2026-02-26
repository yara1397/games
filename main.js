// تنظیمات اولیه بازی
const GRID_SIZE = 25; // تعداد خانه‌ها (باید مربع کامل باشد: 9، 16، 25، 36 و غیره)
const GAME_DURATION = 30; // طول بازی بر حسب ثانیه

// گرفتن المنت‌ها از صفحه
const gridElement = document.getElementById("grid");
const scoreElement = document.getElementById("score");
const timeElement = document.getElementById("time");
const bestScoreElement = document.getElementById("best-score");
const startButton = document.getElementById("start-btn");
const resetButton = document.getElementById("reset-btn");
const messageElement = document.getElementById("message");

// وضعیت بازی
let score = 0;
let bestScore = 0;
let remainingTime = GAME_DURATION;
let timerId = null;
let currentTargetIndex = null;
let isGameRunning = false;

// ایجاد خانه‌های بازی
function createGrid() {
  gridElement.innerHTML = "";
  for (let i = 0; i < GRID_SIZE; i++) {
    const cell = document.createElement("button");
    cell.className = "cell";
    cell.type = "button";
    cell.dataset.index = i;
    cell.addEventListener("click", handleCellClick);
    gridElement.appendChild(cell);
  }
}

// انتخاب یک هدف جدید به صورت تصادفی
function pickNewTarget() {
  const cells = gridElement.querySelectorAll(".cell");

  // همه خانه‌ها را از حالت هدف خارج کن
  cells.forEach((cell) => cell.classList.remove("cell-target"));

  // انتخاب اندیس تصادفی
  const randomIndex = Math.floor(Math.random() * cells.length);
  currentTargetIndex = randomIndex;

  const targetCell = cells[randomIndex];
  if (targetCell) {
    targetCell.classList.add("cell-target");
  }
}

// هندل کلیک روی خانه‌ها
function handleCellClick(event) {
  if (!isGameRunning) return;

  const clickedIndex = Number(event.currentTarget.dataset.index);

  // اگر روی خانه هدف کلیک شده
  if (clickedIndex === currentTargetIndex) {
    score++;
    scoreElement.textContent = score.toString();
    messageElement.innerHTML = "<strong>آفرین!</strong> ادامه بده...";
    pickNewTarget();
  } else {
    // کلیک اشتباه
    if (score > 0) {
      score--;
      scoreElement.textContent = score.toString();
    }
    messageElement.textContent = "اشتباه بود! سعی کن فقط روی خانه‌ی سبز کلیک کنی.";
  }
}

// شروع بازی
function startGame() {
  if (isGameRunning) return;

  isGameRunning = true;
  score = 0;
  remainingTime = GAME_DURATION;
  scoreElement.textContent = "0";
  timeElement.textContent = remainingTime.toString();

  startButton.disabled = true;
  resetButton.disabled = false;

  messageElement.textContent = "بازی شروع شد! سریع روی خانه‌های سبز کلیک کن.";

  pickNewTarget();
  startTimer();
}

// تایمر بازی
function startTimer() {
  clearInterval(timerId);

  timerId = setInterval(() => {
    remainingTime--;
    timeElement.textContent = remainingTime.toString();

    if (remainingTime <= 0) {
      endGame();
    }
  }, 1000);
}

// پایان بازی
function endGame() {
  clearInterval(timerId);
  isGameRunning = false;
  startButton.disabled = false;

  // حذف هدف
  const cells = gridElement.querySelectorAll(".cell");
  cells.forEach((cell) => cell.classList.remove("cell-target"));

  // آپدیت بهترین امتیاز
  if (score > bestScore) {
    bestScore = score;
    bestScoreElement.textContent = bestScore.toString();
    messageElement.innerHTML = `زمان تموم شد! 🎉 امتیاز تو: <strong>${score}</strong> (رکورد جدید!)`;
  } else {
    messageElement.innerHTML = `زمان تموم شد! امتیاز تو: <strong>${score}</strong>. دوباره امتحان کن!`;
  }
}

// ریست بازی بدون تغییر رکورد
function resetGame() {
  clearInterval(timerId);
  isGameRunning = false;
  score = 0;
  remainingTime = GAME_DURATION;
  currentTargetIndex = null;

  scoreElement.textContent = "0";
  timeElement.textContent = remainingTime.toString();
  messageElement.textContent = "بازی ریست شد. برای شروع دوباره، روی «شروع بازی» کلیک کن.";

  startButton.disabled = false;
  resetButton.disabled = false;

  const cells = gridElement.querySelectorAll(".cell");
  cells.forEach((cell) => cell.classList.remove("cell-target"));
}

// رویداد کلیک روی دکمه‌ها
startButton.addEventListener("click", startGame);
resetButton.addEventListener("click", resetGame);

// راه‌اندازی اولیه صفحه
createGrid();
timeElement.textContent = GAME_DURATION.toString();
bestScoreElement.textContent = "0";

