const choices = [ "rock", "paper", "scissors" ]
const rounds = { win: 2, loss: 2, tie: 0 }

// Ignore me
function test() {
  const response = getUserChoice();
  console.log("Test response: ", response)
}

// ### Create function to start game
function startGame() {
  Object.keys(rounds).forEach(key => {
    rounds[key] = 0
  })
  startRound()
}

// ### Create function to start round
function startRound() {
  const totalRounds = Object.values(rounds).reduce(
    (previous, current) => previous + current  
  )
  if (totalRounds < 5) {
    const computerChoice = getComputerChoice()
    const userChoice = getUserChoice()
    if (computerChoice && userChoice) {
      scoreRound(computerChoice, userChoice)
    }
    else {
      console.log("Error at startRound")
    }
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
  if (computerChoice === userChoice) {
    console.log("It's a tie!!")
    rounds.tie++
  }
  else if (userChoice === "rock") {
    if (computerChoice === "scissors") {
      console.log("You won!!")
      rounds.win++
    }
    if (computerChoice === "paper") {
      console.log("You lose!!")
      rounds.loss++
    }
  }
  else if (userChoice === "scissors") {
    if (computerChoice === "paper") {
      console.log("You won!!")
      rounds.win++
    }
    if (computerChoice === "rock") {
      console.log("You lose!!")
      rounds.loss++
    }
  }
  else if (userChoice === "paper") {
    if (computerChoice === "rock") {
      console.log("You won!!")
      rounds.win++
    }
    if (computerChoice === "scissors") {
      console.log("You lose!!")
      rounds.loss++
    }
  }
  endRound()
}

// ### Create function to keep score and start new round if <5 turns
function endRound() {
  const totalRounds = Object.values(rounds).reduce(
    (previous, current) => previous + current  
  )
  if (totalRounds < 5) {
    console.log(`Results after ${totalRounds} rounds:`)
    for (let [key, value] of Object.entries(rounds)) {
      console.log(`${key}: ${value}`)
    }
    startRound();
  } else {
    endGame()
  }
}

// ### Create function to end game when 5 turns are completed (or user hits cancel/escape) and display final results
function endGame() {
  console.log("Game is over")
  const totalRounds = Object.values(rounds).reduce(
    (previous, current) => previous + current  
  )
  if (totalRounds > 0) {
    console.log("Final Score:")
    for (const [key, value] of Object.entries(rounds)) {
      console.log(`${key}: ${value}`)
    }
  }
  if (rounds.win > rounds.loss) {
    console.log("You're the winner!!")
  }
  if (rounds.win < rounds.loss) {
    console.log("Sorry, you lost...")
  }
  if (rounds.win === rounds.loss) {
    console.log("You tied with the computer!!")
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