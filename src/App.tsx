import { useState } from 'react'
import './App.css'

type SquareValue = 'X' | 'O' | null

const WINNING_LINES = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal
  [2, 4, 6], // diagonal
]

function calculateWinner(board: SquareValue[]): SquareValue {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a] // 'X' or 'O'
    }
  }
  return null // no winner yet
}

function App() {
  const [board, setBoard] = useState<SquareValue[]>(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState<boolean>(true)

  const winner = calculateWinner(board)
  const isDraw = !winner && board.every((square) => square !== null)

  function handleSquareClick(index: number) {
    if (board[index] !== null || winner) return // ignore if filled or game over

    const newBoard = [...board]
    newBoard[index] = xIsNext ? 'X' : 'O'

    setBoard(newBoard)
    setXIsNext(!xIsNext)
  }

  function handleRestart() {
    setBoard(Array(9).fill(null))
    setXIsNext(true)
  }

  return (
    <div className="game">
      <h1>Tic-Tac-Toe</h1>
      <p className={`status ${winner ? 'status-winner' : isDraw ? 'status-draw' : ''}`}>
        {winner
          ? `🎉 ${winner} Wins!`
          : isDraw
          ? "🤝 It's a Draw!"
          : `Next player: ${xIsNext ? 'X' : 'O'}`}
      </p>
      <button className="restart" onClick={handleRestart}>
        Restart
      </button>
      <div className="board">
        {board.map((square, index) => (
          <button
            key={index}
            className="square"
            onClick={() => handleSquareClick(index)}
          >
            {square}
          </button>
        ))}
      </div>
    </div>
  )
}

export default App