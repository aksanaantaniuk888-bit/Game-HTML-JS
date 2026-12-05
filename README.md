
# Wordle Game

A simple Wordle-style game built with HTML and JavaScript for my Techtonica project. The goal is to guess a five-letter word by answering a randomly selected question.

## How to Play

- Read the question and enter a five-letter word.
- You have six attempts to guess the correct answer.
- Click Submit to check your guess.
- [a] - Correct letter, correct position.
- (a) - Correct letter, wrong position.
- a - Letter is not in the word.
- The game ends when you guess the correct word or run out of attempts.
- Click Play Again to start a new game.

## Demo

[Play Wordle Game](https://aksanaantaniuk888-bit.github.io/Game-HTML-JS/)

[Watch Game Demo](./demo.mov)


## Features

- Random question selection
- Input length validation
- Uppercase and lowercase input support
- Letter matching
- Attempt counter
- Guess history
- Winning and losing messages
- Game timer
- History of the last three completed games
- Play Again button

Game history includes the correct word, number of used attempts, game duration, and game result (Won or Lost).

Game history is saved while the page is open. Refreshing the page clears the history.

## How to Run Locally

1. Clone the repository: git clone [Game-HTML-JS](https://github.com/aksanaantaniuk888-bit/Game-HTML-JS.git)
2. Open the Game-HTML-JS project folder.
3. Open index.html in your browser.
4. Start playing!

No additional installations are required.

## Technologies Used

- HTML
- JavaScript
- Git and GitHub

## What I Learned

One of my biggest challenges was implementing the game history. At first, my game history saved every guess instead of the final result of each completed game. I wanted to save the result only when the user won or used all six attempts. Thanks to Ethan Bolt for helping me understand and solve this problem.

Another challenge was the Play Again button. Initially, I used just one line of code, location.reload(), to restart the game. However, reloading the page also cleared my game history.

To solve this problem, I broke it down into smaller steps. I started thinking about what happens when the page reloads and what I wanted to see on the screen when starting a new game. Step by step, I cleared the input, guess history, messages, and timer, reset the attempts, enabled the input and Submit button, and selected a random question.

This project helped me understand how to break a big problem into smaller tasks and solve them one step at a time.
