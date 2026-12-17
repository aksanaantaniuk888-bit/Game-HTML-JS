function GuessHistory(props) {
    return (
        <>
            <h2>Guess History</h2>
            {props.guessHistory.map((guess, index) => <p key={index}>{guess}</p>)}
        </>
    )
}

export default GuessHistory