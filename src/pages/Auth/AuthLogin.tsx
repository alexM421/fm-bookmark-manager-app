//Auth
import { useState } from "react";
import TextInput from "../../shared/TextInput/TextInput";
import AuthCard from "./AuthCard/AuthCard";

export default function AuthLogin () {


    const [formInputs, setFormInputs] = useState({
        email: "",
        password: ""
    })

    const { email, password } = formInputs

    const handleChange = ( category: string, value: string ) => {
        setFormInputs(prevInputs => ({...prevInputs, [category]: value}))
    }

    return(
        <AuthCard
            title="Log in to your account"
            desc="Welcome back! Please enter your details."
            links={[
                {
                    text: "Forgot Password?",
                    linkText: "Reset It",
                    link: "/auth/reset",
                    linkId: "reset-password"
                },
                {
                    text: "Don't have an account?",
                    linkText: "Sign Up",
                    link: "/auth/sign-up",
                    linkId: "sign-up"
                },
            ]}
        >
            <TextInput
                legend="Email"
                value={email}
                onChange={(value: string) => handleChange("email", value)}
                key={`email-input`}
            />
            <TextInput
                legend="Password"
                value={password}
                onChange={(value: string) => handleChange("password", value)}
                key={`password-input`}
            />
        </AuthCard>
    )
}