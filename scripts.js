// Initialize variables to:
//   Hold choices
const choices = ["rock", "paper", "scissors"]
//   Hold rounds
const rounds = {win: 0, loss: 0, tie: 0}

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

function test() {
  let response = getUserChoice();
  console.log("Test response: ", response)
}