// بازی سنگ کاغذ قیچی
const rpsWinsElement = document.getElementById("rps-wins");
const rpsLossesElement = document.getElementById("rps-losses");
const rpsDrawsElement = document.getElementById("rps-draws");
const rpsPlayerElement = document.getElementById("rps-player");
const rpsComputerElement = document.getElementById("rps-computer");
const rpsMessageElement = document.getElementById("rps-message");
const rpsResetButton = document.getElementById("rps-reset");
const rpsButtons = Array.from(document.querySelectorAll("[data-rps]"));

const RPS_LABELS = {
  rock: "سنگ 🪨",
  paper: "کاغذ 📄",
  scissors: "قیچی ✂️",
};

let rpsWins = 0;
let rpsLosses = 0;
let rpsDraws = 0;

function randomRpsChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * choices.length)];
}

function updateRpsScoreboard() {
  rpsWinsElement.textContent = rpsWins.toString();
  rpsLossesElement.textContent = rpsLosses.toString();
  rpsDrawsElement.textContent = rpsDraws.toString();
}

function decideRpsResult(player, computer) {
  if (player === computer) return "draw";
  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "win";
  }
  return "lose";
}

function handleRpsClick(event) {
  const playerChoice = event.currentTarget.dataset.rps;
  const computerChoice = randomRpsChoice();

  rpsPlayerElement.textContent = RPS_LABELS[playerChoice];
  rpsComputerElement.textContent = RPS_LABELS[computerChoice];

  const result = decideRpsResult(playerChoice, computerChoice);

  if (result === "win") {
    rpsWins++;
    rpsMessageElement.textContent = "تو بردی! آفرین 🎉";
  } else if (result === "lose") {
    rpsLosses++;
    rpsMessageElement.textContent =
      "این بار کامپیوتر برد؛ دوباره امتحان کن 🙂";
  } else {
    rpsDraws++;
    rpsMessageElement.textContent = "مساوی شد! دوباره بازی کن 🤝";
  }

  updateRpsScoreboard();
}

function resetRpsGame() {
  rpsWins = 0;
  rpsLosses = 0;
  rpsDraws = 0;
  rpsPlayerElement.textContent = "-";
  rpsComputerElement.textContent = "-";
  rpsMessageElement.textContent =
    "سنگ، کاغذ، قیچی یک بازی شانسی و تاکتیکی ساده است: سنگ قیچی را می‌برد، قیچی کاغذ را و کاغذ سنگ را.";
  updateRpsScoreboard();
}

rpsButtons.forEach((btn) => btn.addEventListener("click", handleRpsClick));
rpsResetButton.addEventListener("click", resetRpsGame);

// راه‌اندازی اولیه
resetRpsGame();

