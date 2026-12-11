import { useState } from 'react'
function GuessForm() {
    console.log("GuessForm");
    const [guessWord, setGuessWord] = useState("");
    console.log(guessWord);
    return ( // for -> htmlFor, 
        <form>
            <label htmlFor="guess">Enter your guess:</label>
            <input type="text" id="guess" required value={guessWord} onChange={(event) => setGuessWord(event.target.value)} />

            <button id="submit" type="submit">Submit</button>
        </form>
    )

}
export default GuessForm