import { languages } from "./languages";
import { useState, useEffect, useCallback } from "react";
import clsx from "clsx";

const App = () => {
  const randomWord =
    languages[Math.floor(Math.random() * languages.length)].name.toLowerCase();
  const [currentWord, setCurrentWord] = useState(randomWord);
  console.log(currentWord);
  const [guessedLetters, setGuessedLetters] = useState([]);
  const wrongGuessCount = guessedLetters.filter(
    (letter) => !currentWord.includes(letter)
  ).length;
  const isGameWon = currentWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));
  const isGameLost = wrongGuessCount >= languages.length;
  const isGameOver = isGameWon || isGameLost;
  function addGuessedLetter(letter) {
    setGuessedLetters((prevLetters) =>
      prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter]
    );
  }

  const languageElements = languages.map((lang, index) => {
    const isLanguageLost = index < wrongGuessCount;
    const styles = {
      backgroundColor: lang.backgroundColor,
      color: lang.color,
    };
    const className = clsx("languages", isLanguageLost && "lost");
    return (
      <span className={className} style={styles} key={lang.name}>
        {lang.name}
      </span>
    );
  });

  const letterElements = currentWord
    .split("")
    .map((letter, index) => (
      <span key={index}>
        {guessedLetters.includes(letter) && letter.toUpperCase()}
      </span>
    ));

  const alphabet = "abcdefghijklmnopqrstuvwxyz.";
  const keyboardElements = alphabet.split("").map((letter) => {
    const isGuessed = guessedLetters.includes(letter);
    const isCorrect = isGuessed && currentWord.includes(letter);
    const isWrong = isGuessed && !currentWord.includes(letter);
    const className = clsx({
      correct: isCorrect,
      wrong: isWrong,
    });

    return (
      <button
        className={className}
        onClick={() => addGuessedLetter(letter)}
        disabled={isGameOver}
        key={letter}
      >
        {letter.toUpperCase()}
      </button>
    );
  });
  const gameStatusClass = clsx({
    won: isGameWon,
    lose: isGameLost,
  });

  const newGame = useCallback(() => {
    setCurrentWord(randomWord);
    setGuessedLetters([]);
  }, [randomWord]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const letter = event.key.toLowerCase();
      if (alphabet.includes(letter) && !isGameOver) {
        addGuessedLetter(letter);
      } else if (event.key === "Enter") {
        newGame();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isGameOver, newGame]);

  return (
    <main>
      <header>
        <h1>Assembly: Endgame</h1>
        <p>
          Guess the word within 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </header>

      <section>
        {isGameWon ? (
          <h2 className={gameStatusClass}>Winner</h2>
        ) : isGameLost ? (
          <h2 className={gameStatusClass}>Loser</h2>
        ) : null}
      </section>

      <figure>{languageElements}</figure>
      <article>{letterElements}</article>
      <figure>{keyboardElements}</figure>
      {isGameOver && (
        <button onClick={newGame}>
          <span>N</span>ew Game
        </button>
      )}
    </main>
  );
};

export default App;
