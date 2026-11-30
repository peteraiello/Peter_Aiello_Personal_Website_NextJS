import React, {useContext} from "react";
import cx from "classnames";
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
            <button className={cx("relative overflow-hidden transition-all ease-in-out duration-[300ms] inline-block h-[34px] rounded-full w-[68px]", theme === "mobile" ? " bg-white border dark:border-brandBlue border-brandRed" : "border border-darkGray dark:border-white")} onClick={(e) => clickHandler(e)} aria-label="Toggle Dark Theme">
                <span className={`flex items-center justify-center w-[28px] h-[28px] transition-all duration-300 translate-y-[-0.5px] ${darkThemeActive === true ? 'translate-x-[37px]' : 'translate-x-[2px]'}`}>                   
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