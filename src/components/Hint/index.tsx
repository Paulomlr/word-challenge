import styles from "./styles.module.css"
import iconTip from "../../assets/tip.svg"

type Props = React.ComponentProps<"p"> & {
    hint: string;
}

const Hint = ({ hint, ...rest }: Props) => {
    return (
        <div className={styles.hint}>
            <div className={styles.iconTip}>
                <img src={iconTip} alt="Ícone de dica" className={styles.icon} />
            </div>
            <div className={styles.text} {...rest}>
                <strong>Dica</strong>
                <p>{hint}</p>
            </div>
        </div>
    )
}

export default Hint