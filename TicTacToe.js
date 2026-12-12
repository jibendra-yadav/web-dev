let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newgame = document.querySelector("#newgame");
let msg = document.querySelector("#msg");
let msgContainer = document.querySelector(".msgContainer");
let turnX = true;
let count = 0;
// turnX.classList.add("Xred");

const winningPatterns = [
  // Horizontal (Rows)
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],

  // Vertical (Columns)
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],

  // Diagonal
  [0, 4, 8],
  [2, 4, 6],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("button was clicked");
    if (turnX === true) {
      box.innerText = "X";
      turnX = false;
    } else {
      // turnX.classList.remove("Xred");
      box.innerText = "O";
      turnX = true;
    }
    box.disabled = true;
    count++;

    let isWinner = checkWinner();
    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

const showDraw = () => {
  msg.innerText = "Game is Draw";
  msgContainer.classList.remove("hide");
  disableboxes();
};

const gameDraw = () => {
  showDraw();
};
const resetgame = () => {
  turnX = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};

const disableboxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};
const showWinner = (winner) => {
  msg.innerText = `Congratulation, The Winner is ${winner}`;
  msgContainer.classList.remove("hide");
  disableboxes();
};

const checkWinner = () => {
  for (pattern of winningPatterns) {
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;

    if (pos1val != "" && pos2val != "" && pos3val != "") {
      if (pos1val === pos2val && pos2val === pos3val) {
        console.log("winner", pos1val);
        showWinner(pos1val);
        return true;
      }
    }
  }
  return false;
};

newgame.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);
