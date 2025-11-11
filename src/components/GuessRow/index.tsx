import styles from "./styles.module.css"

type Props = React.ComponentProps<"div"> & {
  word: string;
  correctLetters: string[];
}

const GuessRow = ({ word, correctLetters, ...rest }: Props) => {
  return (
    <div className={styles.row} {...rest}>
      {word.split("").map((letter, i) => {
        const isCorrect = correctLetters.includes(letter.toUpperCase());
        const className = isCorrect ? styles.correct : styles.empty;

        return (
          <div key={i} className={`${styles.letter} ${className}`}>
            {isCorrect ? letter.toUpperCase() : ""}
          </div>
        )
      })}
    </div>
  )
}

export default GuessRow