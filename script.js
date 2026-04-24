const min = 1;
const max = 100;
const number = Math.floor(Math.random() * (max - min + 1)) + min;

let attempts = 0;

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");

guessBtn.addEventListener("click", () => {
  const userGuess = Number(guessInput.value);

  if (isNaN(userGuess)) {
    message.textContent = "Enter a valid number!";
    return;
  }

  if (userGuess < min || userGuess > max) {
    message.textContent = "Number out of range!";
    return;
  }

  attempts++;

  if (userGuess > number) {
    message.textContent = " Lower number please";
  } else if (userGuess < number) {
    message.textContent = " Higher number please";
  } else {
    message.textContent = ` Correct! The number was ${number}`;
    attemptsText.textContent = `Attempts: ${attempts}`;
    guessBtn.disabled = true;
  }

  guessInput.value = "";
  guessInput.focus();
});
