import Guess from "../Guess/Guess";
import "./GuessResults.css";

const GuessResults = ({ guesses }: { guesses: string[] }) => {
  const rows = Array(5).fill("");
  return (
    <div className="GuessResult-container">
      {rows.map((_, idx) => (
        <Guess key={idx} guess={guesses[idx]} />
      ))}
    </div>
  );
};

export default GuessResults;
