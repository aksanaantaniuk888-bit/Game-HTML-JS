// Question bank 
const questions = [
    ["What is something delicious you can eat with your hands?", "peach"],
    ["What animal might you see on a farm?", "horse"],
    ["What is something you might find while walking in nature?", "stone"],
    ["What fruit can be red or green?", "apple"],
    ["What animal lives in the ocean?", "whale"],
    ["What can you see in the sky at night?", "stars"],
    ["What can you see in the sky on a rainy day?", "cloud"]
];

// Random question
//
// Math.floor(Math.random() * number) 
// get a length of the array questions
//generate a random index

let randomIndex = Math.floor(Math.random() * questions.length);
// get a questions by its generated index
let question = questions[randomIndex][0];
let secretWord = questions[randomIndex][1];


// Game variables
//
// questions = all questions - array
// secretWord = right answer
// randomIndex - for questions
// question - select question 
//
// HTML - form 
//
// guessWord 
//guessForm - input 
//questionElement
// message feedback 


// input
//
// html <form>
// get by ID 
//-  guessWord 
//- guessForm - input 
//- questionElement
// -message feedback 
// -attempts
const guessWord = document.getElementById("guess");
const guessForm = document.getElementById("guessForm");
const questionElement = document.getElementById("question");
const message = document.getElementById("message");
const input = document.getElementById("guess");
const attemptsElement = document.getElementById("attempts");
const playAgain = document.getElementById("playAgain");
const submitButton = document.getElementById("submit");
const startTime = new Date();
const endTime = new Date();
const timerElement = document.getElementById("timer");
const gameHistoryElement = document.getElementById("gameHistory");

// display random question - connect js and html form
questionElement.textContent = question;

//add event listener to the form 
//
// press the button submit -> recieve input
//  create input=guessWord - convert the word to lowercase
// print guessWord

//set up for attempts on 1 guess
const maxAttempts = 6;
let usedAttempts = 0;
let remainingAttempts = maxAttempts;

// array for all guesses
const guessHistory = [];
const historyElement = document.getElementById("guessHistory");

//array for game history
let gameHistory = [];

//
//
//
//EVENT LISTENER
guessForm.addEventListener("submit", (event) => {

    event.preventDefault();
    const guessWord = input.value.toLowerCase();
    console.log(guessWord);



    //check the length guessWord for the length
    // if the guessWord length is != 5  --> show the message word has to be with 5 letters
    if (guessWord.length != 5) {
        message.textContent = "Please enter a 5-letter word.";
        return;
    }
    message.textContent = "";

    //matches
    // check each letter from secretWord and guessWord 
    // and check for matching
    // create array with  string letters - split 

    const remainingLetters = secretWord.split("");
    const result = [];

    //check-loop each letter of guessWord
    // compare guessWOrd with secretWord[i]
    // if the letters AND position match -> [letter]
    // guessWord[i]===secretWord[i]
    //  [letter] = R_ight
    // find the matching index in remainingLetters indexOf
    // cut this letter  - array.splice(startIndex, deleteCount);
    // remove the matched letter so we don't count it twice
    // then put it in result
    // if the letter match -> {letter} - .includes
    //  {letter} = A_lmost
    // if the letter NO match -> letter
    // letter = N_o

    for (let i = 0; i < 5; i++) {
        if (guessWord[i] === secretWord[i]) {
            result.push("R");
            remainingLetters.splice(remainingLetters.indexOf(guessWord[i]), 1);
        } else {
            result.push("N");
        }
    }
    for (let i = 0; i < 5; i++) {
        if (result[i] === "N") {
            if (remainingLetters.includes(guessWord[i])) {
                result[i] = "A";
                remainingLetters.splice(remainingLetters.indexOf(guessWord[i]), 1);
            }
        }
    }



    // output result - formating
    // loop through the result 
    // if R -> [ ]
    // else if A -> ( )
    // else if N -> letter

    for (let i = 0; i < 5; i++) {
        if (result[i] === "R") {
            result[i] = `[${guessWord[i]}]`;
        } else if (result[i] === "A") {
            result[i] = `(${guessWord[i]})`;
        } else {
            result[i] = guessWord[i];
        }
    }



    //attempts
    // max attempts = 6
    // set up fot 1 guesses start with 0, remaining 6 
    // +1 attempts for start guesses after each guess
    // -1 attempts from remaining  after each guess -> when it will be 6 = finished the game
    // show how many attemts are left
    usedAttempts++;
    remainingAttempts--;
    attemptsElement.textContent = `Attempts remaining: ${remainingAttempts}`;

    // show the guess history
    // store all guesses in array
    // add newest guest first - unshift
    guessHistory.unshift(result.join(" "));

    const newGuess = document.createElement("p");
    newGuess.textContent = guessHistory[0];
    historyElement.prepend(newGuess);

    // game result
    // check if the guess Word === secretWord. -> winning message
    // stop the game 
    // show button play again -> click - reload the page 
    // else if remainingAttempts = 0 -> losing message 
    // stop thhe game 
    //show the button play again -> click - reload the page
    // when we see play again button -> disable the input and submit button

    let gameOver = false;
    if (guessWord === secretWord) {
        message.textContent = "Congratulations! You guessed the word!";
        input.disabled = true;
        submitButton.disabled = true;
        playAgain.hidden = false;
        gameOver = true;
    } else if (remainingAttempts === 0) {
        message.textContent = `Better luck next time! The correct word was ${secretWord}.`
        input.disabled = true;
        submitButton.disabled = true;
        playAgain.hidden = false;
        gameOver = true;
    }
    if (gameOver) {


        //Game timer
        // record the start time
        // 
        //record the end time when the user wins or loses
        //if guessWord === secretWord OR remainingAttempts === 0 
        // calculate the game duration

        let gameDuration;
        if (guessWord === secretWord || remainingAttempts === 0) {
            endTime.setTime(Date.now());
            gameDuration = Math.floor((endTime - startTime) / 1000);
            timerElement.textContent = `Game duration: ${gameDuration} sec.`;

        }

        // game history
        // create empty array for game history
        //saved ? the coorect answer and used attempts and game duration and won or lost
        //keep only last 3 game result -  check  length =<3
        // remove oldest 1 result after 3 game - .pop()
        // showest newes game rusult first - .unshifft()
        // result = secreWord, usedAttempts, gameDuration, gameResult 

        let gameResult;
        if (guessWord === secretWord) {
            gameResult = "Won";
        } else {
            gameResult = "Lost";
        }

        gameHistory.unshift([secretWord, usedAttempts, gameDuration, gameResult]);
        console.log(gameHistory);

        if (gameHistory.length > 3) {
            gameHistory.pop();
            console.log(gameHistory);
        }
    }
    gameHistoryElement.textContent = "";

    for (let i = 0; i < gameHistory.length; i++) {
        const game = gameHistory[i];
        const newGame = document.createElement("p");
        newGame.textContent = `Word: ${game[0]}, Attempts: ${game[1]}, Time: ${game[2]} seconds, Result: ${game[3]}`;
        gameHistoryElement.appendChild(newGame);
    }


});

// play again button !!!! FIX IT
// reset game attempts - after click: used attempts=0, remaining=6
//clear a guess history
// reset e text message
// 
playAgain.addEventListener("click", () => {

    randomIndex = Math.floor(Math.random() * questions.length);
    question = questions[randomIndex][0];
    secretWord = questions[randomIndex][1];
    questionElement.textContent = question;


    usedAttempts = 0;
    remainingAttempts = maxAttempts;
    attemptsElement.textContent = `Attempts remaining: ${remainingAttempts}`;
    while (guessHistory.length > 0) {
        guessHistory.shift();
    }

    historyElement.textContent = "";
    input.value = "";
    message.textContent = "";
    timerElement.textContent = "";

    startTime.setTime(Date.now());

    input.disabled = false;
    submitButton.disabled = false;
    playAgain.hidden = true;

});



