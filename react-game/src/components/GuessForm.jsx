import { useState } from 'react'
function GuessForm(props) {

    console.log("GuessForm");
    const [guessWord, setGuessWord] = useState("");
    console.log(guessWord);

    const handleSubmit = (event) => {
        event.preventDefault();
        props.onGuess(guessWord);
        //clear the input
        setGuessWord("");
    }

    return ( // for -> htmlFor, 
        <form onSubmit={handleSubmit}>
            <label htmlFor="guess">Enter your guess:</label>
            <input type="text" id="guess" required value={guessWord} onChange={(event) => setGuessWord(event.target.value)} />

            <button id="submit" type="submit">Submit</button>
        </form>
    )

}
export default GuessForm