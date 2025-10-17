"use client"

import { createContext, ReactNode, useContext, useEffect, useState } from "react";

type Props = {
    children: ReactNode
}

type ContextType = {
    value: string;
    toggleTheme: () => void;
}

export const ThemeContext = createContext<ContextType | null>(null);

export const ThemeProvider = ({ children }: Props) => {

    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === "light" ? "dark" : "light");
    }

    return (
        <ThemeContext.Provider value={{ value: theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => useContext(ThemeContext);