const statusText = document.querySelector(".Status");
const turnText = document.querySelector(".turn");
const boxes = document.querySelectorAll(".box");
const restartBtn = document.querySelector(".restart button");

let currentPlayer = "X";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

const winningPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];



function updateTurnText() {
  turnText.innerText = "Turn : " + currentPlayer;
}


function handleClick(e) {
  const index = Array.from(boxes).indexOf(e.target);

  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  e.target.innerText = currentPlayer;

  checkResult();

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  updateTurnText();
}


function checkResult() {
  for (let pattern of winningPatterns) {
    let [a, b, c] = pattern;

    if (
      board[a] !== "" &&
      board[a] === board[b] &&
      board[b] === board[c]
    ) {
      gameActive = false;
      statusText.innerText = `Status : ${board[a]} wins`;

      // highlight winning cells
      boxes[a].style.background = "#b4ffb4";
      boxes[b].style.background = "#b4ffb4";
      boxes[c].style.background = "#b4ffb4";

      return;
    }
  }

  // draw
  if (!board.includes("") && gameActive) {
    gameActive = false;
    statusText.innerText = "Status : Draw";
  }
}


function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;

  statusText.innerText = "Status : Playing";
  updateTurnText();

  boxes.forEach(b => {
    b.innerText = "";
    b.style.background = "white";
  });
}



updateTurnText();
statusText.innerText = "Status : Playing";

boxes.forEach(box => box.addEventListener("click", handleClick));
restartBtn.addEventListener("click", restartGame);