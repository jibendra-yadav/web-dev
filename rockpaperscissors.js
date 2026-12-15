let userScore = 0;
let botScore = 0;
const msg1 = document.querySelector("#msg1");

const choices = document.querySelectorAll(".choice");

const genBotChoice = () => {
  const options = ["rock", "paper", "scissor"];
  let randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  console.log("The Game is Draw!");
  msg1.innerText = "Game was Draw";
  msg1.style.backgroundColor = "#07313f";
};

showWinner = (userWin) => {
  if (userWin) {
    console.log("You Win!");
    msg1.innerText = "You Win!";
    msg1.style.backgroundColor = "green";
  } else {
    console.log("You Lose!");
    msg1.innerText = "You Lose";
    msg1.style.backgroundColor = "red";
  }
};
const playgame = (userChoice) => {
  console.log("User Choice is: ", userChoice);

  const botChoice = genBotChoice();
  console.log("Bot Choice is: ", botChoice);

  if (userChoice === botChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = botChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = botChoice === "scissor" ? false : true;
    } else {
      userWin = botChoice === "rock" ? false : true;
    }
    showWinner(userWin);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playgame(userChoice);
  });
});
