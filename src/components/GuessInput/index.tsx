import styles from "./styles.module.css"

type Props = Omit<React.ComponentProps<"form">, "onChange" | "onSubmit"> & {
    value: string;
    onChange: (value: string) => void;
    onSubmit: () => void;
    disabled?: boolean;
};

const GuessInput = ({ value, onChange, onSubmit, disabled = false, ...rest }: Props) => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (value && !disabled) onSubmit();
    };

    return (
        <form onSubmit={handleSubmit} className={styles.form} {...rest}>
            <label className={styles.label}>Palpite</label>
            <div className={styles.inputGroup}>
                <input
                    type="text"
                    maxLength={1}
                    value={value}
                    onChange={(e) => onChange(e.target.value.toUpperCase())}
                    disabled={disabled}
                    className={styles.input}
                />
                <button
                    type="submit"
                    disabled={disabled || !value}
                    className={styles.button}
                >
                    Confirmar
                </button>
            </div>
        </form>
    );
};

export default GuessInput;