import chalk from "chalk";
import { select } from "@inquirer/prompts";

// MAIN MENU
export async function showMainMenu(gameState) {
  const action = await select({
    message: "Main Menu",
    choices: [
      { name: "Start Game", value: "start" },
      { name: "See Stats", value: "stats" },
      { name: "Reset Stats", value: "reset" },
      { name: "Quit", value: "quit" },
    ],
  });

  switch (action) {
    case "start":
      await startGame(gameState);
      break;

    case "stats":
      showStats(gameState);
      await select({
        message: "Press Enter to go back",
        choices: [{ name: "Back", value: "back" }],
      });
      await showMainMenu(gameState);
      break;

    case "reset":
      resetGame(gameState);
      console.log(chalk.blue("Stats have been reset."));
      await showMainMenu(gameState);
      break;

    case "quit":
      console.log(chalk.green("Goodbye! 👋"));
      process.exit(0);
  }
}

// GAME START
export async function startGame(gameState) {
  const choices = ["rock", "paper", "scissors"];

  const computerChoice =
    choices[Math.floor(Math.random() * choices.length)];

  const userChoice = await select({
    message: "Choose your weapon",
    choices: choices.map((choice) => ({
      name: choice,
      value: choice,
    })),
  });

  const result = determineWinner(userChoice, computerChoice);
  updateStats(result, gameState);

  console.log(chalk.blue(`Computer chose: ${computerChoice}`));

  if (result === "win") console.log(chalk.green("You WIN! 🎉"));
  else if (result === "lose") console.log(chalk.red("You LOSE! 😢"));
  else console.log(chalk.yellow("It's a TIE! 🤝"));

  await showMainMenu(gameState);
}

// DETERMINE WINNER
export function determineWinner(userChoice, computerChoice) {
  const winMap = {
    rock: "scissors",
    paper: "rock",
    scissors: "paper",
  };

  if (userChoice === computerChoice) return "tie";

  return winMap[userChoice] === computerChoice ? "win" : "lose";
}

// UPDATE STATS
export function updateStats(result, gameState) {
  if (result === "win") gameState.stats.wins++;
  else if (result === "lose") gameState.stats.losses++;
  else gameState.stats.ties++;
}

// SHOW STATS
export function showStats(gameState) {
  console.log(chalk.blue("\nGame Statistics:"));
  console.log(chalk.green(`Wins: ${gameState.stats.wins}`));
  console.log(chalk.red(`Losses: ${gameState.stats.losses}`));
  console.log(chalk.yellow(`Ties: ${gameState.stats.ties}\n`));
}

// RESET STATS
export function resetGame(gameState) {
  gameState.stats = {
    wins: 0,
    losses: 0,
    ties: 0,
  };
}