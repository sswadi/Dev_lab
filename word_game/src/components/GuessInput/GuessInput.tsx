"use client";
import React from "react";
import "./guessInput.css";

export default function GuessInput({
  handleSubmitGuess,
}: {
  handleSubmitGuess: (guess: string) => void;
}) {
  const [input, setInput] = React.useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (input.length !== 5) {
      window.alert("Please enter a 5 letter word :)");
    }
    handleSubmitGuess(input);
    console.log("User guessed:", input);
    setInput("");
  }

  return (
    <div className="game-container">
      <form className="game-form" onSubmit={handleSubmit}>
        <label>Enter the guess: </label>
        <input
          required
          minLength={5}
          maxLength={5}
          className="inputBox"
          type="text"
          placeholder="Enter guess.."
          value={input}
          onChange={(e) => setInput(e.target.value.toUpperCase())}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
