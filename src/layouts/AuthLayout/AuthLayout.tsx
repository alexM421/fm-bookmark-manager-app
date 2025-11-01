//CSS
import styles from "./AuthLayout.module.css"
//react-router 
import { Outlet } from "react-router-dom"

export default function AuthLayout () {



    return(
        <div className={styles["auth-layout"]}>
            <Outlet/>
        </div>
    )
}