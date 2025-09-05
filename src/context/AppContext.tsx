// src/context/AppContext.tsx
import { createContext, useState, ReactNode } from "react";
import { appData } from "../data/appData";

interface AppContextProps {
    appData: typeof appData;
    currentUser: any;
    setCurrentUser: (user: any) => void;
    theme: string;
    setTheme: (theme: string) => void;
}

export const AppContext = createContext<AppContextProps | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
    const [currentUser, setCurrentUser] = useState<any>(null);
    const [theme, setTheme] = useState<"light" | "dark" | "auto">("light");

    return (
        <AppContext.Provider value={{ appData, currentUser, setCurrentUser, theme, setTheme }}>
            {children}
        </AppContext.Provider>
    );
}
