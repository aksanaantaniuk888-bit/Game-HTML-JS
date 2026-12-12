// main parts
// 1. import
// 2. state - function 
// 3. return - what display
// 4. export 

import { useState } from 'react'
import Question from './components/Question.jsx'
import { questions } from './questions.js'
import GuessForm from './components/GuessForm.jsx'
import './App.css'

function App() {

  const [randomIndex] = useState(
    () => Math.floor(Math.random() * questions.length));
  const question = questions[randomIndex][0];

  const handleGuess = (guessWord) => {
    guessWord = guessWord.toLowerCase();
    if (guessWord.length !== 5) {
      console.log("please enter a 5 letter word.");
      return;
    }
    console.log(guessWord);
  };

  return ( // what exactly display 
    <>

      <h1>Wordle Game</h1>
      <Question question={question} />
      <GuessForm onGuess={handleGuess} />
    </>
  )
}

export default App 
