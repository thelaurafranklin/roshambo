const choices = [ "rock", "paper", "scissors" ]
const rounds = { win: 0, loss: 0, tie: 0 }
let totalRounds = 0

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
  totalRounds = 0
  console.log("Starting new game")
  startRound()
}

// ### Create function to start round
function startRound() {
  // console.log(`startRound called with ${totalRounds} rounds completed`)
  if (totalRounds < 3) {
    // console.log(`startRound rounds < 5 (${totalRounds}) pre-timeout`)
    setTimeout(() => {
      totalRounds++
      console.log(`Starting round ${totalRounds}!`)
      const computerChoice = getComputerChoice()
      const userChoice = getUserChoice()
      if (!userChoice) {
        // console.log("startRound no userChoice: ", totalRounds)
        return
      } else {
        // console.log("startRound calling scoreRound: ", totalRounds)
        scoreRound(computerChoice, userChoice)
      }
    }, 2000)
  } else {
    // console.log("startRound: ending game. reached round: ", totalRounds)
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
  // console.log("getUserChoice called: ", totalRounds)
  const response = prompt("What do you choose? rock, paper, or scissors?")
  if (response === null) {
    // console.log(`getUserChoice ending game with ${totalRounds} rounds completed`)
    endGame()
  } else {
    const answer = response.toLowerCase();
    if (choices.includes(answer)) {
      return answer
    } else {
      // console.log("getUserChoice calling itself: ", totalRounds)
      return getUserChoice()
    }
  }
}

// ### Create function to compare the two choices and determine win, lose, tie
function scoreRound(computerChoice, userChoice) {
  // console.log("scoreRound called: ", totalRounds)
  console.log(`Results of round ${totalRounds}`)
  if (computerChoice === userChoice) {
    console.log("It's a tie!!")
    rounds.tie++
  }
  else if (userChoice === "rock") {
    if (computerChoice === "scissors") {
      console.log("You win!!")
      rounds.win++
    }
    if (computerChoice === "paper") {
      console.log("You lose!!")
      rounds.loss++
    }
  }
  else if (userChoice === "scissors") {
    if (computerChoice === "paper") {
      console.log("You win!!")
      rounds.win++
    }
    if (computerChoice === "rock") {
      console.log("You lose!!")
      rounds.loss++
    }
  }
  else if (userChoice === "paper") {
    if (computerChoice === "rock") {
      console.log("You win!!")
      rounds.win++
    }
    if (computerChoice === "scissors") {
      console.log("You lose!!")
      rounds.loss++
    }
  }
  // console.log("scoreRound calling endRound: ", totalRounds)
  endRound()
}

// ### Create function to keep score and start new round if <5 turns
function endRound() {
  // console.log(`endRound called with ${totalRounds} rounds completed`)
  if (totalRounds < 3) {
    if (totalRounds === 1) {
      console.log(`Results after ${totalRounds} round:`)
    } else {
      console.log(`Results after ${totalRounds} rounds:`)
    }  
    for (let [key, value] of Object.entries(rounds)) {
      console.log(`${key}: ${value}`)
    }
    // console.log(`endRound calling startRound with ${totalRounds} rounds completed`)
    startRound();
  } else {
    setTimeout(() => {
      // console.log(`endRound calling endGame with ${totalRounds} rounds completed`)
      endGame()
    }, 1000);
  }
}

// ### Create function to end game when 5 turns are completed (or user hits cancel/escape) and display final results
function endGame() {
  // console.log(`endGame called with ${totalRounds} rounds complete`)
  console.log("Game is over")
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
  // setTimeout(() => {
  //   const decision = confirm("Would you like to play again?")
  // if (decision) {
  //   startGame()
  // } else {
  //   console.log("Maybe next time")
  // }
  // }, 2000);
}