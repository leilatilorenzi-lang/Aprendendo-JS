const choices = ["Rock", "Paper", "Scissors"];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");

function playGame(playerChoice) 
{
    const computerChoice = choices[Math.floor(Math.random() * 3)]
    let result = "";

    if(playerChoice === computerChoice)
    {
        result = "It's a Tie";
    }
    else if(
        playerChoice === "Rock" && computerChoice === "Scissors" ||
        playerChoice === "Paper" && computerChoice === "Rock" ||
        playerChoice === "Scissors" && computerChoice === "Paper"
    ) 
    {
        result = "You win";
    }
    else {
        result = "You Lose"
    }
    playerDisplay.textContent = `Player ${playerChoice}`
    computerDisplay.textContent = `Computer ${computerChoice}`
    resultDisplay.textContent = result
}
