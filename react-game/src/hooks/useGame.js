// hooks - how to manage React state


import { useState } from 'react'
import { questions } from '../data/questions.js'
import { checkGuess } from '../utils/checkGuess.js'

function useGame() {
    const [randomIndex, setRandomIndex] = useState(
        () => Math.floor(Math.random() * questions.length));
    const question = questions[randomIndex][0];
    const secretWord = questions[randomIndex][1];

    // create where we can store the messages = empty
    const [message, setMessage] = useState("");

    // create state for attempts = 6 (max)
    const maxAttempts = 6;
    const [remainingAttempts, setRemainingAttempts] = useState(maxAttempts);

    // store guess history
    const [guessHistory, setGuessHistory] = useState([]);

    // store game status 
    const [gameOver, setGameOver] = useState(false);

    //store the game start time
    const [startTime, setStartTime] = useState(() => new Date());

    //game duration
    const [gameDuration, setGameDuration] = useState(0);

    //store comleted games 
    const [gameHistory, setGameHistory] = useState([]);
    // validation of guessWord 
    // toLoweCase, message if word !== 5 -> setMessage
    const handleGuess = (guessWord) => {

        // stop the function if we finished game - gameOver
        if (gameOver === true) {
            return;
        }
        guessWord = guessWord.toLowerCase();
        if (guessWord.length !== 5) {
            setMessage("Please enter a 5-letter word.");
            return;
        }
        // calculate game duration
        if (guessWord === secretWord || remainingAttempts - 1 === 0) {
            const endTime = new Date();
            const duration = Math.floor((endTime - startTime) / 1000);
            setGameDuration(duration);

            const usedAttempts = maxAttempts - (remainingAttempts - 1);
            let gameResult;

            if (guessWord === secretWord) {
                gameResult = "Won";
            } else {
                gameResult = "Lost";
            }
            setGameHistory([
                [secretWord, usedAttempts, duration, gameResult],
                ...gameHistory
            ].slice(0, 3));
        }



        // show empty message when the guessWord === 5
        setMessage("");
        // call the function checkGuess 
        const result = checkGuess(guessWord, secretWord);
        //save result and guesshistory after attemp
        setGuessHistory([result, ...guessHistory]);


        // -1 attempts when the guessWord ===5
        setRemainingAttempts(remainingAttempts - 1);


        // message win
        if (guessWord === secretWord) {
            setMessage("Congratulations! You guessed the word!")
            setGameOver(true);
        } else if (remainingAttempts - 1 === 0) {
            setMessage(`Better luck next time! The correct word was ${secretWord}.`)
            setGameOver(true);
        }

    };

    // play again - call everything that we need for new game
    const handlePlayAgain = () => {
        setRandomIndex(Math.floor(Math.random() * questions.length));
        setRemainingAttempts(maxAttempts);
        setGuessHistory([]);
        setMessage("");
        setGameOver(false);
        setStartTime(new Date());
        setGameDuration(0);

    };

    return {
        question,
        message,
        remainingAttempts,
        guessHistory,
        gameOver,
        gameDuration,
        gameHistory,
        handleGuess,
        handlePlayAgain
    };

}

export default useGame