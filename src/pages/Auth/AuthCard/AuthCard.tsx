//CSS
import styles from "./AuthCard.module.css"
//contexts
import { useThemeContext } from "../../../contexts/ThemeContext"
//shared
import Button from "../../../shared/Button/Button"
//AuthCard
import AuthCardLink from "./AuthCardLink"

export type LinkObj = {
    text: string,
    linkText: string,
    link: string,
    linkId: string,
} 

type AuthCardProps = {
    title: string,
    desc: string,
    links: LinkObj[]
    children: React.ReactNode,
}

export default function AuthCard ({ title, desc, links, children }: AuthCardProps) {

    const { isDark } = useThemeContext()

    return(
        <div className={styles["auth-card"]}>

            <img src={`/logo-${isDark? "dark":"light"}-theme.svg`}/>

            <div className={styles["auth-card-header"]}>
                <h1 className="text-preset-1">{title}</h1>
                <p className="text-preset-4-medium">{desc}</p>
            </div>

            <form className={styles["auth-card-form"]} >
                { children }
                <Button variant="primary">Log in</Button>
            </form> 

            <div className={styles["auth-card-links"]}>
                {links.map(linkObj => 
                    <AuthCardLink
                        linkObj={linkObj}
                        key={linkObj.linkId}
                    />
                )}
            </div>
            
        </div>
    )
}