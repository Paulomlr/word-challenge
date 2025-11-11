import styles from "./styles.module.css";

type Props = React.ComponentProps<"div"> & {
    letters: string[];
    targetWord: string;
};

const UsedLetters = ({ letters, targetWord, ...rest }: Props) => {
    return (
        <div className={styles.container} {...rest}>
            <p className={styles.title}>Letras utilizadas</p>
            <div className={styles.letters}>
                {letters.map((letter, i) => (
                    <span key={i} className={targetWord.includes(letter) ? styles.correct : styles.wrong} >
                        {letter}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default UsedLetters;
