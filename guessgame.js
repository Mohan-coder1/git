const secretNumber = Math.floor(Math.random() * 20) + 1;
let attempts = 0;

console.log("I'm thinking of a number from 1 to 20.");

function guessNumber() {
  const answer = prompt("Your guess:");

  if (answer === null) {
    console.log("Game cancelled.");
    return;
  }

  const guess = Number(answer);

  if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
    console.log("Enter a whole number from 1 to 20.");
    guessNumber();
    return;
  }

  attempts++;

  if (guess < secretNumber) {
    console.log("Too low! Try again.");
    guessNumber();
  } else if (guess > secretNumber) {
    console.log("Too high! Try again.");
    guessNumber();
  } else {
    console.log(`You got it in ${attempts} guesses!`);
  }
}

guessNumber();
