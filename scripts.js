// Initialize variables to:
//   Hold choices
const choices = ["rock", "paper", "scissors"]
//   Hold rounds
const rounds = {win: 2, loss: 2, tie: 0}

// Ignore me
function test() {
  let response = getUserChoice();
  console.log("Test response: ", response)
}

// ### Create function to start game
// Set rounds back to zero
// Call startRound function
function startGame() {
  Object.keys(rounds).forEach(key => { rounds[key] = 0 })
  console.log('startRound')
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
  let totalRounds = Object.values(rounds).reduce(
    (previous, current) => previous + current  
  )
  if (totalRounds < 5) {
    let computerChoice = getComputerChoice()
    let userChoice = getUserChoice()
    if (computerChoice && userChoice) { scoreRound(computerChoice, userChoice) }
    else { console.log("Error at startRound")}
  } else {
    console.log("endGame")
  }
}

// ### Create function to select computer's choice
// Initialize a variable to hold a random number between 0 and 2
// Return that number's position in the choices array
function getComputerChoice() {
  let num = Math.floor(Math.random() * 3)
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
  let response = prompt("What do you choose? rock, paper, or scissors?")
  if (response === null) { console.log("endGame") }
  else {
    let answer = response.toLowerCase();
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
  let totalRounds = Object.values(rounds).reduce(
    (previous, current) => previous + current  
  )
  if (totalRounds < 5) {
    console.log(`Results after ${totalRounds} rounds:`)
    for (const [key, value] of Object.entries(rounds)) {
      console.log(`${key}: ${value}`)
    }
    startRound();
  } else {
    console.log("endGame")
  }
}