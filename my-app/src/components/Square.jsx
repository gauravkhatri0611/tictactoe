export default function Square({ value, onClick, disabled, isWinning }) {
  const textColor =
    value === "X"
      ? "text-blue-700"
      : value === "O"
        ? "text-rose-700"
        : "text-gray-300";

  const bgColor = isWinning
    ? "bg-green-200 hover:bg-green-200"
    : "bg-gray-200 hover:bg-gray-300";

  return (
    <button
      type="button"
      aria-label={`Square ${value ? `has ${value}` : "is empty"}`}
      disabled={disabled}
      onClick={onClick}
      className={[
        "w-full h-24 text-3xl font-bold transition-colors duration-200",
        bgColor,
        textColor,
        "disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:bg-gray-200",
      ].join(" ")}
    >
      {value}
    </button>
  );
}
