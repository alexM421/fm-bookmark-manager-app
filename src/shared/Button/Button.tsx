//CSS
import styles from "./Button.module.css"

type ButtonProps = {
    variant: string,
    children: React.ReactNode
}

export default function Button ({ variant, children }: ButtonProps) {

    return(
        <button className={`${styles["button"]} ${styles[variant]} text-preset-3`}>
            { children }
        </button>
    )
}