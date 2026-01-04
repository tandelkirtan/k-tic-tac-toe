const startScreen = document.getElementById("start");
const form = document.getElementById("form");
const p1NameDisplay = document.getElementById("p1-name");
const p2NameDisplay = document.getElementById("p2-name");

// Store player names globally or in localStorage if we wanted persistence
let player1Name = "Player 1";
let player2Name = "Player 2";

form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Get names from input
    const p1Input = form.name1.value.trim();
    const p2Input = form.name2.value.trim();

    if (p1Input) player1Name = p1Input;
    if (p2Input) player2Name = p2Input;

    // Update main UI
    p1NameDisplay.textContent = player1Name;
    p2NameDisplay.textContent = player2Name;

    // Hide start screen
    startScreen.classList.add("hide");

    // Initialize game if needed (handled in ticktack.js mostly, but we might need to trigger something)
    // For now, ticktack.js handles the game loop, this just sets up names.
    updateTurnIndicator(); // Function from ticktack.js (we need to make sure scripts load order or scope allows this)
});
