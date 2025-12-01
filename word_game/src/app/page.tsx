"use client";

import Header from "../components/Header/Header";
import GuessInput from "../components/GuessInput/GuessInput";
import GuessResults from "../components/GuessResults/GuessResults";
import React from "react";

export default function Home() {
  const [guesses, setGuesses] = React.useState<string[]>([]);

  const handleSubmitGuess = (guess: string) => {
    setGuesses([...guesses, guess]);
  };
  return (
    <div>
      <Header />
      <GuessResults guesses={guesses} />
      <GuessInput handleSubmitGuess={handleSubmitGuess} />
    </div>
  );
}
