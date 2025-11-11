import { useState, useEffect } from "react"

import Header from "./components/Header"
import GameStatus from "./components/GameStatus"
import Hint from "./components/Hint"
import GuessRow from "./components/GuessRow"
import GuessInput from "./components/GuessInput"
import UsedLetters from "./components/UsedLetters"

import { WORDS } from "./utils/words";
import type { Challenge } from "./utils/words";

import styles from "./app.module.css"
import "./global.css"

export default function app() {
  const [currentWord, setCurrentWord] = useState<Challenge | null>(null);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [correctLetters, setCorrectLetters] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [attemptsLeft, setAttemptsLeft] = useState(10);

  useEffect(() => {
    const random = Math.floor(Math.random() * WORDS.length);
    setCurrentWord(WORDS[random]);
  }, []);

  const handleReset = () => {
    const random = Math.floor(Math.random() * WORDS.length);
    setCurrentWord(WORDS[random]);
    setGuessedLetters([]);
    setCorrectLetters([]);
    setCurrentGuess("");
    setAttemptsLeft(10);
  };

  const handleSubmit = () => {
    if (!currentGuess || !currentWord) return;
    const letter = currentGuess.toUpperCase();

    if (guessedLetters.includes(letter)) {
      setCurrentGuess("");
      return;
    }

    setGuessedLetters((prev) => [letter, ...prev]);

    const wordUpper = currentWord.word.toUpperCase();
    if (wordUpper.includes(letter)) {
      const updatedCorrect = [...correctLetters, letter];
      setCorrectLetters(updatedCorrect);

      const allGuessed = wordUpper.split("").every((char) => updatedCorrect.includes(char));

      if (allGuessed) {
        alert(`🎉 Parabéns! Você acertou a palavra: ${currentWord.word.toUpperCase()}`);
        handleReset();
      }
    } else {
      const remainingAttempts = attemptsLeft - 1;
      setAttemptsLeft(remainingAttempts);

      if (remainingAttempts <= 0) {
        alert(`💀 Acabaram suas tentativas! A palavra correta era: ${currentWord.word.toUpperCase()}. Clique em OK para reiniciar.`);
        handleReset();
      }
    }

    setCurrentGuess("");
  };

  return (
    <div className={styles.app}>
      <div className={styles.container}>
        <Header />
        <GameStatus attemptsLeft={attemptsLeft} maxAttempts={10} onReset={handleReset} />
        <Hint hint={currentWord?.tip ?? ""} />
        <GuessRow word={currentWord?.word ?? ""} correctLetters={correctLetters} />
        <GuessInput value={currentGuess} onChange={(value) => setCurrentGuess(value)} onSubmit={handleSubmit}
          disabled={attemptsLeft <= 0} />
        <UsedLetters letters={guessedLetters} targetWord={currentWord?.word ?? ""} />
      </div>
    </div>
  )
}