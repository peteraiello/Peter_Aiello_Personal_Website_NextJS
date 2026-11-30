import React, { useState, useRef, useEffect }  from "react";
import Link from "next/link";
import { LogoNew } from "./logo-new";
import { ThemeToggleButton } from "../../components/button/theme-toggle";
import { MobileMenuOpen } from "../../components/icons/mobile-menu-open";
import { MobileMenuClosed } from "../../components/icons/mobile-menu-closed";
import cx from "classnames";

interface MenuItem {
    /**
     * Item
     */
    label?: string,
    /**
     * href
     */
    href?: string,
}

interface HeaderProps {
    /**
     * Menu Items
     */
    items?: MenuItem[]
}

export const Header = ({items}:HeaderProps) => {

    const [menuOpen, setMenuOpen] = useState(false);

    const headerRef = useRef<HTMLElement | null>(null);

    const [headerScrolled, setHeaderScrolled] = useState(false);

    const mobileMenuClicked = () => {
        console.log('mobile menu clicked!');
        setMenuOpen(!menuOpen)
    }

    const handleScroll = () => {

        if(scrollY > 100) {
            setHeaderScrolled(true);
        } else {
            setHeaderScrolled(false);
        }
    }


    useEffect(() => {

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        }

    },[]);


    return (
            <header ref={headerRef} className={`fixed z-[100] w-full transition-all duration-300 text-darkGray dark:text-white ${headerScrolled === true ? 'dark:bg-darkGray bg-white' : 'bg-white dark:bg-darkGray md:bg-transparent bg-opacity-90'} `}>
                <div className="wrapper max-w-[1400px] px-5">
                    <div className="py-5 flex gap-10 items-center justify-between md:justify-normal">
                        <Link href={'/'} className={`focus:rounded-full transition-all duration-300 ${headerScrolled ? 'w-[50px] h-[50px]' : 'w-[88px] h-[88px]' }`}>
                            <span className="opacity-0 absolute font-0 ">Return to homepage</span>
                            <LogoNew /> 
                        </Link>
                        <div className="flex items-center">
                            {
                                (items && items.length > 0) &&
                                    <nav className="desktop-menu hidden md:block">
                                        <ul className="flex mr-10 gap-10">
                                            {items?.map((item, index) => {
                                                return (
                                                    <li key={index}>
                                                        <Link className="after:transition-all dark:after:border-brandBlue after:border-brandRed after:border-b after:block after:w-0 hover:after:w-full font-transducer font-normal transition-all duration-150 dark:hover:text-brandBlue hover:text-brandRed" href={item?.href ? item?.href : ''}>{item?.label}</Link>
                                                    </li>
                                                )
                                            })}
                                        </ul>
                                    </nav>
                            }        

                            <button onClick={mobileMenuClicked} className="flex md:hidden justify-center items-center w-[50px] h-[50px]" aria-expanded={menuOpen} id={"mobile-menu-panel"}>
                                {menuOpen ?                                  
                                    <MobileMenuClosed />
                                    :
                                    <MobileMenuOpen /> 
                                }
                            </button>
                            
                            <div className="hidden md:block">
                                <ThemeToggleButton theme={"desktop"} />
                            </div>
                        </div>                        
                    </div>                  
                </div>

                {(items && items.length > 0) &&
                    <div className={cx(`transition-[grid-template-rows] duration-300 ease-in-out grid `, menuOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]" )}>
                        <div className={cx("min-h-0 overflow-hidden bg-darkGray block md:hidden")} id="mobile-menu-panel">
                            <div className="flex flex-col gap-[37px] p-5">
                                <nav className="mobile-menu">
                                    <ul className="flex flex-col items-end gap-4">
                                        {items?.map((item, index) => {
                                            return (
                                                <li key={index}>
                                                    <Link className="text-white font-transducer-extended" href={item?.href ? item?.href : ''}>{item?.label}</Link>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </nav>
                                <div className="flex justify-end">
                                    <ThemeToggleButton theme={"mobile"} />
                                </div>
                            </div>
                        </div>
                    </div>
                }
            </header>
    )
}
