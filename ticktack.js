const boxes = document.querySelectorAll(".box");
const resetBtn = document.querySelector(".btn-reset");
const exitBtn = document.querySelector(".btn-exit"); // New Exit Button
const popup = document.getElementById("popup");
const newGameBtn = document.getElementById("newgame");
const winnerMsg = document.getElementById("winner-message");
const turnIndicator = document.getElementById("turn-indicator");
const p1Card = document.getElementById("p1-card");
const p2Card = document.getElementById("p2-card");
const score1El = document.getElementById("score1");
const score2El = document.getElementById("score2");
const startScreenOverlay = document.getElementById("start"); // Re-select start screen

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "O"; // Player 1 starts with O
let isGameActive = true;
let scores = {
    O: 0,
    X: 0
};

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Initialize Game
function initGame() {
    boxes.forEach(box => {
        box.addEventListener("click", handleBoxClick);
    });
    resetBtn.addEventListener("click", resetBoard);
    exitBtn.addEventListener("click", exitGame); // Add listener
    newGameBtn.addEventListener("click", () => {
        resetBoard();
        popup.classList.add("hide");
    });
    updateTurnIndicator();
}

function handleBoxClick(e) {
    const box = e.target;
    const index = box.getAttribute("data-index");

    if (board[index] !== "" || !isGameActive) {
        return;
    }

    updateBox(box, index);
    checkResult();
}

function updateBox(box, index) {
    board[index] = currentPlayer;
    box.innerText = currentPlayer;
    box.classList.add(currentPlayer.toLowerCase());
    box.disabled = true;
}

function switchPlayer() {
    currentPlayer = currentPlayer === "O" ? "X" : "O";
    updateTurnIndicator();
}

function updateTurnIndicator() {
    // Access global names from start.js if available, else default
    const p1Name = (typeof player1Name !== 'undefined') ? player1Name : "Player 1";
    const p2Name = (typeof player2Name !== 'undefined') ? player2Name : "Player 2";

    if (currentPlayer === "O") {
        turnIndicator.innerText = `${p1Name}'s Turn (O)`;
        p1Card.classList.add("active");
        p2Card.classList.remove("active");
    } else {
        turnIndicator.innerText = `${p2Name}'s Turn (X)`;
        p2Card.classList.add("active");
        p1Card.classList.remove("active");
    }
}

function checkResult() {
    let roundWon = false;

    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        const a = board[winCondition[0]];
        const b = board[winCondition[1]];
        const c = board[winCondition[2]];

        if (a === "" || b === "" || c === "") {
            continue;
        }

        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        announceWinner(currentPlayer);
        return;
    }

    if (!board.includes("")) {
        announceDraw();
        return;
    }

    switchPlayer();
}

function announceWinner(winner) {
    isGameActive = false;
    scores[winner]++;
    updateScoreboard();
    
    const p1Name = (typeof player1Name !== 'undefined') ? player1Name : "Player 1";
    const p2Name = (typeof player2Name !== 'undefined') ? player2Name : "Player 2";
    
    const winnerName = winner === "O" ? p1Name : p2Name;
    winnerMsg.innerText = `🎉 ${winnerName} Wins!`;
    
    setTimeout(() => {
        popup.classList.remove("hide");
    }, 500);
}

function announceDraw() {
    isGameActive = false;
    winnerMsg.innerText = "It's a Draw! 🤝";
    setTimeout(() => {
        popup.classList.remove("hide");
    }, 500);
}

function updateScoreboard() {
    score1El.innerText = scores.O;
    score2El.innerText = scores.X;
}

function resetBoard() {
    board = ["", "", "", "", "", "", "", "", ""];
    isGameActive = true;
    currentPlayer = "O"; // Reset to Player 1 starts
    
    boxes.forEach(box => {
        box.innerText = "";
        box.classList.remove("x", "o");
        box.disabled = false;
    });
    
    updateTurnIndicator();
}

function exitGame() {
    // Reset Game Board
    resetBoard();
    
    // Reset Scores
    scores.O = 0;
    scores.X = 0;
    updateScoreboard();

    // Show Start Screen
    startScreenOverlay.classList.remove("hide");
}

// Start the game logic
initGame();
