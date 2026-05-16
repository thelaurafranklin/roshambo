// Initialize variables to:
//   Hold choices
const choices = ["rock", "paper", "scissors"]
//   Hold rounds
const rounds = {win: 2, loss: 2, tie: 0}

// Ignore me
function test() {
  const response = getUserChoice();
  console.log("Test response: ", response)
}

// ### Create function to start game
// Set rounds back to zero
// Call startRound function
function startGame() {
  Object.keys(rounds).forEach(key => { rounds[key] = 0 })
  startRound()
}

// ### Create function to start round
// Count values in rounds variable
// If values are less than 5
//   Initialize variable to hold results of calling getComputerChoice
//   Initialize variable to hold results of calling getUserChoice
//   Call scoreRound function with variables as parameters
// If values are 5
//   Call endGame function
function startRound() {
  const totalRounds = Object.values(rounds).reduce(
    (previous, current) => previous + current  
  )
  if (totalRounds < 5) {
    const computerChoice = getComputerChoice()
    const userChoice = getUserChoice()
    if (computerChoice && userChoice) { scoreRound(computerChoice, userChoice) }
    else { console.log("Error at startRound")}
  } else {
    endGame()
  }
}

// ### Create function to select computer's choice
// Initialize a variable to hold a random number between 0 and 2
// Return that number's position in the choices array
function getComputerChoice() {
  const num = Math.floor(Math.random() * 3)
  return choices[num]
}

// ### Create function to select user's choice
// Prompt user to choose one of the three options
// If prompt returns null (user hits cancel/escape)
//   Call endGame function
// Else validate user choice
//   If choice is validated
//     return it
//   If choice doesn't match
//     Call function again
function getUserChoice() {
  const response = prompt("What do you choose? rock, paper, or scissors?")
  if (response === null) { console.log("endGame") }
  else {
    const answer = response.toLowerCase();
    if (choices.includes(answer)) { return answer }
    else { return getUserChoice() }
  }
}

// ### Create function to compare the two choices and determine win, lose, tie
// Using function parameters, compare computerChoice and userChoice variables
function scoreRound(computerChoice, userChoice) {
// If choices match
//   Log tie to console
//   Update rounds variable tie
  if (computerChoice === userChoice) {
    console.log("It's a tie!!")
    rounds.tie++
  }
// Else if userChoice is "rock"
//   If computerChoice is "scissors"
//     Log win to console
//     Update rounds variable win
//   If computerChoice is "paper"
//     Log lose to console
//     Update rounds variable loss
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
// Else if userChoice is "scissors"
//   If computerChoice is "paper"
//     Log win to console
//     Update rounds variable win
//   If computerChoice is "rock"
//     Log lose to console
//     Update rounds variable loss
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
// Else if userChoice is "paper"
//   If computerChoice is "rock"
//     Log win to console
//     Update rounds variable win
//   If computerChoice is "scissors"
//     Log lose to console
//     Update rounds variable loss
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
// Call endRound function
  endRound()
}

// ### Create function to keep score and start new round if <5 turns
// Count values in rounds variable
// If values are less than 5
//   Log "Results after x rounds:" to the console
//   Log contents of rounds variable to console
//   Call startRound function
// Else
//   Call endGame function
function endRound() {
  const totalRounds = Object.values(rounds).reduce(
    (previous, current) => previous + current  
  )
  if (totalRounds < 5) {
    console.log(`Results after ${totalRounds} rounds:`)
    for (const [key, value] of Object.entries(rounds)) {
      console.log(`${key}: ${value}`)
    }
    startRound();
  } else {
    endGame()
  }
}

// ### Create function to end game when 5 turns are completed (or user hits cancel/escape) and display final results
// Log "Game is over" to the console
function endGame() {
  console.log("Game is over")
  const totalRounds = Object.values(rounds).reduce(
    (previous, current) => previous + current  
  )
// If there are scores
//   Log "Final Score" to the console
//   Log contents of rounds variable to console
  if (totalRounds > 0) {
    console.log("Final Score:")
    for (const [key, value] of Object.entries(rounds)) {
      console.log(`${key}: ${value}`)
    }
  }

//   If wins > losses
//     Log "You're the winner!!" to the console
//   If wins < losses
//     Log "Sorry, you lost..." to the console
//   If wins = losses
//     Log "You tied with the computer!!" to the console
  if (rounds.win > rounds.loss) {
    console.log("You're the winner!!")
  }
  if (rounds.win < rounds.loss) {
    console.log("Sorry, you lost...")
  }
  if (rounds.win === rounds.loss) {
    console.log("You tied with the computer!!")
  }

// Prompt user to confirm if they want to play again
// If ok
//   Call startGame function
// If cancel
//   Log "Maybe next time" to console
  setTimeout(() => {
    const decision = confirm("Would you like to play again?")
  if (decision) {
    startGame()
  } else {
    console.log("Maybe next time")
  }
  }, 2000);
}