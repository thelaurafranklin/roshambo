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