import styles from "./styles.module.css"
import restart from "../../assets/restart.svg"

type Props = React.ComponentProps<"span"> & {
    attemptsLeft: number;
    maxAttempts: number;
    onReset?: () => void;
}

const GameStatus = ({ attemptsLeft, maxAttempts, onReset, ...rest }: Props) => {
    return (
        <div className={styles.container}>
            <span className={styles.attempts} {...rest}>
                <span className={styles.left}>{attemptsLeft}</span> de {maxAttempts} tentativas
            </span>

            <button className={styles.resetButton} onClick={onReset}>
                <img src={restart} alt="Ícone de reiniciar" className={styles.restart} />
            </button>
        </div>
    )
}

export default GameStatus