
// Tic-Tac-Toe Game Logic
// Built by: Shreshta C K
// Technologies: HTML, CSS, JavaScript (ES6+)


// Selecting all necessary DOM elements
const cells = Array.from(document.querySelectorAll(".cell"));
const turnIndicator = document.getElementById("turnIndicator");
const timerEl = document.getElementById("timer");
const resetBtn = document.getElementById("resetBtn");
const moveSound = document.getElementById("moveSound");
const winSound = document.getElementById("winSound");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");
const closePopup = document.getElementById("closePopup");
const winLine = document.getElementById("winLine");

// Game state variables
let board = Array(9).fill(null);
let currentPlayer = "X";
let gameOver = false;
let timeLeft = 10;
let timer;

// All possible winning combinations
const WINS = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

// Adding event listeners to cells and buttons
cells.forEach(c => c.addEventListener("click", ()=>handleMove(c)));
resetBtn.addEventListener("click", resetGame);
closePopup.addEventListener("click", () => popup.classList.add("hidden"));

// Start the turn timer
startTimer();


// Handle player moves and alternate turns

function handleMove(cell){
  if(gameOver) return; // Stop input if game has ended
  const i = +cell.dataset.index;
  if(board[i]) return; // Prevent clicking filled cells

  board[i] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());
  moveSound.play();

  const winCombo = checkWin(currentPlayer);
  if(winCombo){
    highlightWin(winCombo);
    showPopup(`Player ${currentPlayer} Wins!`);
    winSound.play();
    gameOver = true;
    clearInterval(timer);
    return;
  }

  if(board.every(v => v !== null)){
    showPopup(" It's a Tie!");
    gameOver = true;
    clearInterval(timer);
    return;
  }

  // Switch player and reset timer
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  turnIndicator.textContent = `Player ${currentPlayer}'s Turn`;
  resetTimer();
}


// Check for winning combinations

function checkWin(player){
  return WINS.find(c => c.every(i => board[i] === player));
}


// Highlight the winning cells and draw the line

function highlightWin(combo){
  combo.forEach(i => cells[i].classList.add("win"));
  drawLine(combo);
}


// Draw the glowing line across winning cells

function drawLine(combo){
  const rects = cells.map(c => c.getBoundingClientRect());
  const start = rects[combo[0]];
  const end = rects[combo[2]];
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const angle = Math.atan2(dy, dx) * 180 / Math.PI;
  const dist = Math.sqrt(dx*dx + dy*dy);
  const boardRect = document.getElementById("board").getBoundingClientRect();
  winLine.style.top = ((start.top + end.top) / 2 - boardRect.top) + "px";
  winLine.style.left = ((start.left + end.left) / 2 - boardRect.left - dist/2) + "px";
  winLine.style.transform = `rotate(${angle}deg)`;
  winLine.style.width = dist + "px";
}


// Show popup with result (win/tie/timeout)

function showPopup(message){
  popupText.textContent = message;
  popup.classList.remove("hidden");
}

// Reset the game board and restart everything

function resetGame(){
  board.fill(null);
  gameOver = false;
  currentPlayer = "X";
  turnIndicator.textContent = "Player X's Turn";
  cells.forEach(c => { c.textContent = ""; c.className = "cell"; });
  winLine.style.width = 0;
  popup.classList.add("hidden");
  resetTimer();
}


// Start or reset the 10-second timer for turns

function startTimer(){
  timeLeft = 10;
  timerEl.textContent = `⏳ ${timeLeft}s`;
  clearInterval(timer);
  timer = setInterval(() => {
    if(gameOver) return clearInterval(timer);
    timeLeft--;
    timerEl.textContent = `⏳ ${timeLeft}s`;
    if(timeLeft <= 0){
      showPopup(`⏰ Player ${currentPlayer} timed out!`);
      gameOver = true;
      clearInterval(timer);
    }
  }, 1000);
}


// Reset and restart timer for next player's turn

function resetTimer(){
  clearInterval(timer);
  startTimer();
}
