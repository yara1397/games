// بازی شانس تاس
const diceWinsElement = document.getElementById("dice-wins");
const diceLossesElement = document.getElementById("dice-losses");
const diceDrawsElement = document.getElementById("dice-draws");
const dicePlayerElement = document.getElementById("dice-player");
const diceComputerElement = document.getElementById("dice-computer");
const diceMessageElement = document.getElementById("dice-message");
const diceRollButton = document.getElementById("dice-roll");
const diceResetButton = document.getElementById("dice-reset");

let diceWins = 0;
let diceLosses = 0;
let diceDraws = 0;

function rollSingleDie() {
  return Math.floor(Math.random() * 6) + 1;
}

function updateDiceScoreboard() {
  diceWinsElement.textContent = diceWins.toString();
  diceLossesElement.textContent = diceLosses.toString();
  diceDrawsElement.textContent = diceDraws.toString();
}

function handleDiceRoll() {
  const playerRoll = rollSingleDie();
  const computerRoll = rollSingleDie();

  dicePlayerElement.textContent = playerRoll.toString();
  diceComputerElement.textContent = computerRoll.toString();

  if (playerRoll > computerRoll) {
    diceWins++;
    diceMessageElement.textContent = "تبریک! این دور را بردی 🎉";
  } else if (playerRoll < computerRoll) {
    diceLosses++;
    diceMessageElement.textContent = "این دور را کامپیوتر برد؛ دوباره شانس‌ات را امتحان کن 🙂";
  } else {
    diceDraws++;
    diceMessageElement.textContent = "مساوی شد! هیچ‌کس نبرد 🤝";
  }

  updateDiceScoreboard();
}

function resetDiceGame() {
  diceWins = 0;
  diceLosses = 0;
  diceDraws = 0;
  dicePlayerElement.textContent = "-";
  diceComputerElement.textContent = "-";
  diceMessageElement.textContent =
    "روی «انداختن تاس» کلیک کن تا تاس تو و کامپیوتر با هم بیفتند؛ هر کس عدد بزرگ‌تری بیاورد برنده‌ی آن دور است.";
  updateDiceScoreboard();
}

diceRollButton.addEventListener("click", handleDiceRoll);
diceResetButton.addEventListener("click", resetDiceGame);

// راه‌اندازی اولیه
resetDiceGame();

