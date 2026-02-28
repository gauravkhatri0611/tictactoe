import { useState } from "react";
import Board from "./components/Board";
import { calculateWinner } from "./utils/game";
import Confetti from "react-confetti";

export default function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);

  const result = calculateWinner(board);
  const winner = result?.player ?? null;
  const winningLine = result?.line ?? [];
  const isDraw = !winner && board.every(Boolean);
  const nextPlayer = isXTurn ? "X" : "O";

  const winnerMessage = winner && `Winner: ${winner}`;
  const drawMessage = !winner && isDraw && "Game is a draw!";
  const nextMessage = !winner && !isDraw && `Next player: ${nextPlayer}`;
  const status = winnerMessage || drawMessage || nextMessage;

  function handleSquareClick(index) {
    if (board[index] || winner) return;

    const nextBoard = [...board];
    nextBoard[index] = isXTurn ? "X" : "O";
    setBoard(nextBoard);
    setIsXTurn((t) => !t);
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setIsXTurn(true);
  }

  return (
    <>
      {winner && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={350}
        />
      )}

      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-full max-w-md mx-5">
          <h1 className="text-5xl font-semibold text-white mb-8 text-center">
            Tic Tac Toe Game
          </h1>

          <div
            className={[
              "text-center mb-6 text-2xl font-medium",
              winner
                ? "text-green-500"
                : isDraw
                  ? "text-yellow-400"
                  : "text-white",
            ].join(" ")}
          >
            {status}
          </div>

          <Board
            board={board}
            onSquareClick={handleSquareClick}
            winner={winner}
            winningLine={winningLine}
          />

          <button
            className="w-full py-3 text-lg text-white border rounded-xl hover:bg-gray-50 hover:text-gray-800 transition-colors duration-200"
            onClick={resetGame}
          >
            New Game
          </button>
        </div>
      </div>
    </>
  );
}
