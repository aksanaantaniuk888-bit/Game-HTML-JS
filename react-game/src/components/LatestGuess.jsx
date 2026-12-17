function LatestGuess(props) {
    return (
        <>
            {props.guessHistory.length > 0 && <p>{props.guessHistory[0]}</p>}
        </>
    )
}

export default LatestGuess