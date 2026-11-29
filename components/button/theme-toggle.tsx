import React, {useContext, useEffect} from "react";
import { ThemeContext } from "../../context/ThemeContext/ThemeContext";
import { MoonIcon } from "../icons/moon-icon";
import { SunIcon } from "../icons/sun-icon";

interface ThemeToggleButtonProps {
    theme?: 'mobile' | 'desktop' 
}

export const ThemeToggleButton = ({
    theme = "desktop"
}:ThemeToggleButtonProps) => {

    const {darkThemeActive, toggleDarkTheme} = useContext(ThemeContext);

    const clickHandler = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        toggleDarkTheme !== undefined && toggleDarkTheme();
    }

    return (
        <div className="flex items-center">
            <p className="text-white mr-2">{theme === "desktop" ? "Desktop" : "mobile"}</p>
            <button className={`relative overflow-hidden transition-all ease-in-out duration-[300ms] inline-block h-[34px] rounded-full w-[68px] ${theme === "mobile" ? "border-white border" : ""} ${darkThemeActive === true ? "bg-white" : "bg-darkGray"}`} onClick={(e) => clickHandler(e)} aria-label="Toggle Dark Theme">                 
                <span className={`flex items-center justify-center w-[34px] h-[34px] transition-all duration-300 ${darkThemeActive === true ? 'translate-x-[33px]' : 'translate-x-0'}`}>                   
                    {darkThemeActive ? 
                        <>
                            <MoonIcon />
                        </>    
                    : 
                        <>
                            <SunIcon />
                        </>
                    }
                </span>
            </button>
        </div>
    )
}