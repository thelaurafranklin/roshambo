# roshambo
Rock paper scissors game

## Psuedocode

### Initialize variables
Initialize variables to:
  Hold choices
  Hold rounds

### Create function to start game
Set rounds back to zero
Call startRound function

### Create function to start round
Count values in rounds variable
If values are less than 5
  Initialize variable to hold results of calling getComputerChoice
  Initialize variable to hold results of calling getUserChoice
  Call scoreRound function with variables as parameters
If values are 5
  Call endGame function

### Create function to select computer's choice
Initialize a variable to hold a random number between 0 and 2
Return that number's position in the choices array

### Create function to select user's choice
Prompt user to choose one of the three options
If prompt returns null (user hits cancel/escape)
  Call endGame function
Else validate user choice
  If choice is validated
    return it
  If choice doesn't match
    Call function again

### Create function to compare the two choices and determine win, lose, tie
Using function parameters, compare computerChoice and userChoice variables
If choices match
  Log tie to console
  Update rounds variable tie
Else if userChoice is "rock"
  If computerChoice is "scissors"
    Log win to console
    Update rounds variable win
  If computerChoice is "paper"
    Log lose to console
    Update rounds variable loss
Else if userChoice is "scissors"
  If computerChoice is "paper"
    Log win to console
    Update rounds variable win
  If computerChoice is "rock"
    Log lose to console
    Update rounds variable loss
Else if userChoice is "paper"
  If computerChoice is "rock"
    Log win to console
    Update rounds variable win
  If computerChoice is "scissors"
    Log lose to console
    Update rounds variable loss
Call endRound function

### Create function to keep score and start new round if <5 turns
Count values in rounds variable
If values are less than 5
  Log "Results after x rounds:" to the console
  Log contents of rounds variable to console
  Call startRound function
Else
  Call endGame function

### Create function to end game when 5 turns are completed (or user hits cancel/escape) and display final results
Log "Game is over" to the console
If there are scores
  Log "Final Score" to the console
  Log contents of rounds variable to console
  If wins > losses
    Log "You're the winner!!" to the console
  If wins < losses
    Log "Sorry, you lost..." to the console
  If wins = losses
    Log "You tied with the computer!!" to the console
Prompt user to confirm if they want to play again
If ok
  Call startGame function
If cancel
  Log "Maybe next time" to console