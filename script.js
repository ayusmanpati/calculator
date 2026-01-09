console.log('Hello & welcome to the game of Rock-Paper-Scissor!');

var humanScore = 0;
var computerScore = 0;

playGame();

function getComputerChoice() {
	let a = Math.random();
	if (a >= 0 && a < 0.33) {
		return 'SCISSOR';
	} else if (a >= 0.33 && a < 0.66) {
		return 'ROCK';
	} else {
		return 'PAPER';
	}
}

function getHumanChoice() {
	return prompt('Enter your choice (Rock, Paper, or Scissor):');
}

function playRound(humanChoice, computerChoice) {
	humanChoice = humanChoice.toUpperCase();

	switch (humanChoice) {
		case 'ROCK': {
			if (computerChoice === 'SCISSOR') {
				console.log(`You win! Rock beats Scissor.`);
				humanScore++;
			} else if (computerChoice === 'ROCK') {
				console.log(`It's a draw! Both chose Rock.`);
			} else {
				console.log('You lose! Paper beats Rock.');
				computerScore++;
			}
			break;
		}

		case 'PAPER': {
			if (computerChoice === 'SCISSOR') {
				console.log(`You lose! Scissor beats Paper.`);
				computerScore++;
			} else if (computerChoice === 'PAPER') {
				console.log(`It's a draw! Both chose Paper.`);
			} else {
				console.log('You win! Paper beats Rock.');
				humanScore++;
			}
			break;
		}

		case 'SCISSOR': {
			if (computerChoice === 'PAPER') {
				console.log(`You win! Scissor beats Paper.`);
				humanScore++;
			} else if (computerChoice === 'SCISSOR') {
				console.log(`It's a draw! Both chose Scissor.`);
			} else {
				console.log('You lose! Rock beats Scissor.');
				computerScore++;
			}
			break;
		}

		default:
			console.log('Invalid Choice Mate!');
			return;
	}
}

function playGame() {
	let i = 0;
	for (i = 1; i <= 5; i++) {
		playRound(getHumanChoice(), getComputerChoice());
	}
	console.log('Final Result -->');
	console.log(
		`You Score = ${humanScore} & Computer's Score = ${computerScore}`
	);
	if (humanScore > computerScore) {
		console.log('You Win !');
	} else if (humanScore < computerScore) {
		console.log('You Lose !');
	} else {
		console.log("It's an overall Draw !");
	}
}
