function GuessForm() {
    return ( // for -> htmlFor, 
        <form>
            <label htmlFor="guess">Enter your guess:</label>
            <input type="text" id="guess" required />
            <button id="submit" type="submit">Submit</button>
        </form>
    )
}
export default GuessForm