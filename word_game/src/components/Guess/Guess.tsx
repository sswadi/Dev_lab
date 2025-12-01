import "../Guess/Guess.css";

interface GuessProps {
  guess: string;
}

function Guess({ guess }: GuessProps) {
  const cells = Array(5).fill("");
  return (
    <p className="guess">
      {cells.map((_, idx) => (
        <span key={idx} className="cell">
          {guess ? guess[idx] : ""}
        </span>
      ))}
    </p>
  );
}

export default Guess;
