// Wordle Game 
// Game where you have to guess word 
// 5-letter word with 6 attemps
// store a questions with correct answers 
// randomly select one question

// input 
// user enters a word 
// check if the word has exactly 5 letters
// accept uppercase and lowercase letters
// input can't be empty 


// each letter will be check for matching with correct answer
// if letter  is match AND right position = it will show [ letter ]
// if letter is only match BUT position - wrong -> this letter show  ( letter )
// if letter doesn't match 
// show the letter without any brackets

// give output of the guessing word with hints [ ], ( )

// ATTEMPTS
// increase the number of used attempts after each valid guess
// decrease the number of remaining attempts
// show how many attempts are left 

// Game result
// if the user guesses the correct word -> show a winning message
// if the user uses all 6 attempts without guessing the word -> show a losing message and answer

//Game timer
// record the start time
// recocrd the end 
// calculate aftre attempts and show the game duration

//Game History 
// save the results of previous games
// store the correct answer, attempts and game duration
// show the newest game result first
// keep only the last 3 game results




// Project Requirements

// Make 1 or more games using JS and HTML
// Have at least 50 commits
// - Create descriptive variable names 
// secretWord, guessWord, attempts

//  - Store numbers and strings in variables
//  store question, store answer, store number of attempts

//  - Perform math operations on numbers
 // calculate remaining attempts, game duration, (score ?)

// - Increment and decrement variables
// increase used attemts and decrease remaining atempts 

// - Obtain a random number
// random question

// - Find the length of a string
// check the entered word for 5 letters

// - Index into a string
// compare each letter and their position

// - Create arrays using the proper syntax
// store questions, store guesses, atore attempts

// - Create nested arrays
// store questions with ccorrect answer

// - Index into arrays
// access questions, answers, matching results

// - Change data inside an array using index reassignment
// update letter matching results

// - Change data inside an array using 
// .push(), - add new guess
// .pop(),  - remove last guess
// .shift()  -  remove the oldest game result
// and .unshift() - add a new game reesult to the beginning of thge history
 
// - Define a function using proper syntax
// create a ffunction, check answers with a loop, return 

// - Pass arguments into a function
// pass the guessed word and secret word into a function

// - Understand the difference between global scope and local scope
// variable outside the function - global scope, and inside - local scope

// - Differentiate between var/const/let
// const - can't change = correcr answer - secretWord
// let - can edit - loop index for letters, remaining attempts,  (score ?)

// - new Date(...arguments),
// start time and end time

// - Date.setTime()
// game timer for attempt 

// - Use DOM methods to connect HTML and JS to create a game
// - Include a README with a demo, and instructions for how to run the code