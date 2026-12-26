import { data } from "@/data/languages";
import { createContext, useState, useContext } from "react";

const languageContext = createContext();
const toggleContext = createContext();

export function useLanguageContext(){
    return useContext(languageContext)
}

export function useToggleContext(){
    return useContext(toggleContext)
}

export function LanguageProvider({children}){
    const [language, setLanguage] = useState(data.es)
    const handleLanguage = () => {
        setLanguage((prev) => (prev === data.es ? data.en : data.es))
    }
    return(
        <languageContext.Provider value={language}>
            <toggleContext.Provider value={handleLanguage}>
                {children}
            </toggleContext.Provider>
        </languageContext.Provider>

    );
}