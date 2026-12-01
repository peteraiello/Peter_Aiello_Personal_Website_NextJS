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
            <button className={cx("relative overflow-hidden transition-all ease-in-out duration-[300ms] h-[34px] rounded-full w-[68px]", theme === "mobile" ? "flex items-center md:hidden bg-white border dark:border-brandBlue border-brandRed" : "hidden md:flex md:items-center border border-darkGray dark:border-white")} onClick={(e) => clickHandler(e)} aria-label="Toggle Dark Theme">
                <span className={`p-[1px] flex items-center justify-center w-[28px] h-[28px] transition-all duration-300  ${darkThemeActive === true ? 'translate-x-[37px]' : 'translate-x-[2px]'}`}>                   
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
    )
}