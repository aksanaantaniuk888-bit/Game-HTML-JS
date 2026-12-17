function GameHistory(props) {
    return (
        <>
            <h2>Game History</h2>
            {props.gameHistory.map((game, index) => (
                <p key={index}>
                    {game[0]} | {game[1]} attempts | {game[2]} seconds | {game[3]}
                </p>
            ))}
        </>
    )
}

export default GameHistory