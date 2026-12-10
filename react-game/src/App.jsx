// main parts
// 1. import
// 2. state - function 
// 3. return - what display
// 4. export 

import Question from './components/Question.jsx'
import './App.css'

function App() {
  const question = 'What animal might you see on a farm?';



  return ( // what exactly. display 
    <>

      <h1>Wordle Game</h1>
      <Question question={question} />
    </>
  )
}

export default App
