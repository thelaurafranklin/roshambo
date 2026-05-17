const choices = [ "rock", "paper", "scissors" ]
const rounds = { Win: 0, Loss: 0, Tie: 0 }
let totalRounds = 0

startGame()

// ### Create function to start game
function startGame() {
  Object.keys(rounds).forEach(key => {
    rounds[key] = 0
  })
  totalRounds = 0
  console.log("Starting new game")
  startRound()
}

// ### Create function to start round
function startRound() {
  if (totalRounds < 5) {
    console.log(`Starting round ${totalRounds + 1}!`)
    setTimeout(() => {
      const computerChoice = getComputerChoice()
      const userChoice = getUserChoice()
      if (!userChoice) {
        return
      } else {
        scoreRound(computerChoice, userChoice)
      }
    }, 2000)
  } else {
    endGame()
  }
}

// ### Create function to select computer's choice
function getComputerChoice() {
  const num = Math.floor(Math.random() * 3)
  return choices[num]
}

// ### Create function to select user's choice
function getUserChoice() {
  const response = prompt("What do you choose? rock, paper, or scissors?")
  if (response === null) {
    endGame()
  } else {
    const answer = response.toLowerCase();
    if (choices.includes(answer)) {
      return answer
    } else {
      return getUserChoice()
    }
  }
}

// ### Create function to compare the two choices and determine win, lose, tie
function scoreRound(computerChoice, userChoice) {
  totalRounds++
  if (computerChoice === userChoice) {
    console.log(`Results of round ${totalRounds}: IT'S A TIE!!`)
    rounds.Tie++
  }
  else if (userChoice === "rock") {
    if (computerChoice === "scissors") {
      console.log(`Results of round ${totalRounds}: YOU WIN!!`)
      rounds.Win++
    }
    if (computerChoice === "paper") {
      console.log(`Results of round ${totalRounds}: YOU LOSE!!`)
      rounds.Loss++
    }
  }
  else if (userChoice === "scissors") {
    if (computerChoice === "paper") {
      console.log(`Results of round ${totalRounds}: YOU WIN!!`)
      rounds.Win++
    }
    if (computerChoice === "rock") {
      console.log(`Results of round ${totalRounds}: YOU LOSE!!`)
      rounds.Loss++
    }
  }
  else if (userChoice === "paper") {
    if (computerChoice === "rock") {
      console.log(`Results of round ${totalRounds}: YOU WIN!!`)
      rounds.Win++
    }
    if (computerChoice === "scissors") {
      console.log(`Results of round ${totalRounds}: YOU LOSE!!`)
      rounds.Loss++
    }
  }
  endRound()
}

// ### Create function to keep score and start new round if <5 turns
function endRound() {
  if (totalRounds < 5) {
    if (totalRounds === 1) {
      console.log(`Results after ${totalRounds} round:`)
    } else {
      console.log(`Results after ${totalRounds} rounds:`)
    }
    let results = ``
    for (let [key, value] of Object.entries(rounds)) {
      results+= `${key}: ${value}, `
    }
    console.log(results)
    startRound();
  } else {
    setTimeout(() => {
      endGame()
    }, 1000);
  }
}

// ### Create function to end game when 5 turns are completed (or user hits cancel/escape) and display final results
function endGame() {
  console.log("Game is over")
  if (totalRounds > 0) {
    console.log("Final Score:")
    let results = ``
    for (const [key, value] of Object.entries(rounds)) {
      results+= `${key}: ${value}, `
    }
    console.log(results)
    if (rounds.Win > rounds.Loss) {
    console.log("YOU'RE THE WINNER!!")
    }
    if (rounds.Win < rounds.Loss) {
      console.log("SORRY, YOU LOST THE GAME...")
    }
    if (rounds.Win === rounds.Loss) {
      console.log("YOU TIED WITH THE COMPUTER!!")
    }
  }
  setTimeout(() => {
    const decision = confirm("Would you like to play again?")
  if (decision) {
    startGame()
  } else {
    console.log("Maybe next time")
  }
  }, 2000);
}