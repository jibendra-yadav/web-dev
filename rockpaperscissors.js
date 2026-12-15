let userScore = 0;
let botScore = 0;

const choices = document.querySelectorAll(".choice");

const genBotChoice = () => {
  const options = ["Rock", "Paper", "Scissor"];
  let randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  console.log("The Game is Draw!");
};
const playgame = (userChoice) => {
  console.log("User Choice is: ", userChoice);

  const botChoice = genBotChoice();
  console.log("Bot Choice is: ", botChoice);

  if (userChoice === botChoice) {
    drawGame();
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playgame(userChoice);
  });
});
