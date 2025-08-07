let difficulty = localStorage.getItem("difficulty");
let attempts = 10;
let number = Math.floor(Math.random() * 100) + 1;

if (difficulty === "medium") {
  attempts = 7;
} else if (difficulty === "hard") {
  attempts = 5;
}

document.getElementById("attemptsLeft").textContent = attempts;

function checkGuess() {
  const guess = parseInt(document.getElementById("guessInput").value);
  const feedback = document.getElementById("feedback");

  if (isNaN(guess)) {
    feedback.textContent = "Please enter a valid number.";
    return;
  }

  if (guess === number) {
    feedback.textContent = `🎉 Correct! The number was ${number}.`;
    disableGame();
  } else {
    attempts--;
    if (attempts === 0) {
      feedback.textContent = `❌ Out of attempts! The number was ${number}.`;
      disableGame();
    } else {
      feedback.textContent = guess < number ? "Too low!" : "Too high!";
    }
  }

  document.getElementById("attemptsLeft").textContent = attempts;
}

function disableGame() {
  document.getElementById("guessInput").disabled = true;
}
