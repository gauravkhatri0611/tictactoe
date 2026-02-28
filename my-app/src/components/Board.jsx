import Square from "./Square";

export default function Board({ board, onSquareClick, winner, winningLine }) {
  return (
    <div className="grid grid-cols-3 gap-1 rounded-xl overflow-hidden mb-6">
      {board.map((value, index) => {
        const disabled = Boolean(value) || Boolean(winner);
        const isWinning = winningLine.includes(index);

        return (
          <Square
            key={index}
            value={value}
            disabled={disabled}
            isWinning={isWinning}
            onClick={() => onSquareClick(index)}
          />
        );
      })}
    </div>
  );
}
