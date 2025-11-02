import { createContext, useContext, useEffect, useState, type Dispatch, type SetStateAction } from "react";

type ThemeContextType = {
    setIsDark: Dispatch<SetStateAction<boolean>>,
    isDark: boolean,
}

const ThemeContext = createContext<null | ThemeContextType>(null)

const ThemeProvider = ({ children }: { children: React.ReactNode}) => {

    const [isDark, setIsDark] = useState(false)

    const value = {
        setIsDark: setIsDark,
        isDark: isDark
    }

    useEffect(() => {
        if(isDark){
            document.body.classList.remove("light-mode")
            document.body.classList.add("dark-mode")
        }else{
            document.body.classList.remove("dark-mode")
            document.body.classList.add("light-mode")
        }
    },[isDark])

    return(
        <ThemeContext.Provider value={value}>
            { children }
        </ThemeContext.Provider>
    )
}

const useThemeContext = () => {

    const context = useContext(ThemeContext)

    if(context === null){
        throw new Error("ThemeContext is outside ThemeProvider.")
    }

    return context
}

export { ThemeProvider, useThemeContext }
