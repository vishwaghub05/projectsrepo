const choices = ["rock","paper","scissors"];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScore = document.getElementById("playerScore");
const computerScore = document.getElementById("computerScore");
let playerscore  =0;
let computerscore = 0;

function playGame(playerChoice){
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result ="";

    if(playerChoice === computerChoice){
        result = "It's a TIE";
    }
    else{
        switch(playerChoice){
            case "rock":
                result = (computerChoice === "scissors") ? "You WIN!" : "You LOSE";
                break;
            case "paper":
                result = (computerChoice === "rock") ? "You WIN!" : "You LOSE";
                break;
            case "scissors":
                result = (computerChoice === "paper") ? "You WIN!" : "You LOSE";
                break;
        }
    }

    playerDisplay.textContent = `PLAYER: ${playerChoice}`;
    computerDisplay.textContent = `COMPUETR: ${computerChoice}`;
    resultDisplay.textContent = result;

    resultDisplay.classList.remove("greentext","redtext");

    switch(result){
        case "You WIN!":
            resultDisplay.classList.add("greentext");
            playerscore++;
            playerScore.textContent = playerscore;
            break;
        case "You LOSE":
            resultDisplay.classList.add("redtext");
            computerscore++;
            computerScore.textContent = computerscore;
            break;
    }

}