import styles from "./TextInput.module.css"
//CSS

type TextInputProps = {
    legend: string,
    value: string,
    onChange: (string: string) => void
}

export default function TextInput ({ legend, value, onChange }: TextInputProps) {


    return(
        <div className={styles["text-input"]}>
            <p className="text-preset-4">{legend}</p>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    )
}