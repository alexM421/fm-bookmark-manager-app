//CSS
import type { LinkObj } from "./AuthCard"
import styles from "./AuthCard.module.css"
//React
import { Link } from "react-router-dom"

type AuthCardLinkProps = {
    linkObj: LinkObj
}

export default function AuthCardLink ({ linkObj }: AuthCardLinkProps ) {

    const { text, linkText, link, linkId } = linkObj

    return(
        <div key={`${linkId}-link`} className={styles["auth-card-link"]}>
            <p className="text-preset-4-medium">{text}</p>
            <Link to={link} className="text-preset-4">{linkText}</Link>
        </div>
    )    

}