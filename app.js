// random number generate
let randomNumber = Math.floor(Math.random() * 10) + 1;

function checkGuess() {
    let userGuess = document.getElementById("guess").value;
    let result = document.getElementById("result");

    if (userGuess == "") {
        result.innerHTML = "Please enter a number!";
    }
    else if (userGuess == randomNumber) {
        result.innerHTML = "Correct! You guessed it!";
    }
    else if (userGuess > randomNumber) {
        result.innerHTML = "Too high! Try again.";
    }
    else {
        result.innerHTML = "Too low! Try again.";
    }
}