function PlayAgain(props) {
    return (
        <>
            {props.gameOver && (
                <button onClick={props.onPlayAgain}>Play Again</button>
            )}
        </>
    )
}

export default PlayAgain