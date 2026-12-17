function GameDuration(props) {
    return (
        <>
            {props.gameOver && <p>Game duration: {props.gameDuration} seconds</p>}
        </>
    )
}

export default GameDuration