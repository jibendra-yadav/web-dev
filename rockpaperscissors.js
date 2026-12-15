let userScore = 0;
let botScore = 0;
let gameCount = 0;

const msg1 = document.querySelector("#msg1");
const gameCountPara = document.querySelector("#gameCount");
const choices = document.querySelectorAll(".choice");
const userScorePara = document.querySelector("#user-score");
const botScorePara = document.querySelector("#bot-score");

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

showWinner = (userWin, userChoice, botChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    console.log("You Win!");
    msg1.innerText = `You Win! Your ${userChoice} beats ${botChoice}`;
    msg1.style.backgroundColor = "green";
  } else {
    botScore++;
    botScorePara.innerText = botScore;
    console.log("You Lose!");
    msg1.innerText = `You Lose, ${botChoice} beats Your ${userChoice}`;
    msg1.style.backgroundColor = "red";
  }
};

const playgame = (userChoice) => {
  console.log("User Choice is: ", userChoice);

  const botChoice = genBotChoice();
  console.log("Bot Choice is: ", botChoice);
  gameCount++;
  gameCountPara.innerText = `Game: ${gameCount}`;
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
    showWinner(userWin, userChoice, botChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playgame(userChoice);
  });
});
