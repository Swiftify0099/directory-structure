import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../features/theme/themeSlice";
import Profile from "./userPages/Profile";

const Navbar = () => {
    const dispatch = useDispatch();
    const theme = useSelector((state) => state.theme.mode);
    const [ isOpen, setIsOpen ] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav
            className={ `fixed w-full top-0 left-0 z-50 shadow-lg transition-colors duration-300 ${ theme === "light" ? "bg-white text-gray-800" : "bg-black text-white"
                }` }


        >

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
                <Profile />
                <div className="flex items-center justify-between h-16">

                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                            YF
                        </div>
                        <span
                            className={ `text-xl font-semibold transition-colors duration-300
                                ${ theme === "light" ? "text-gray-800" : "text-gray-100" }` }
                        >
                            YourFirm
                        </span>
                    </div>
                    {/* Desktop Menu */ }
                    <div className="hidden md:flex space-x-8">
                        { [ "Home", "About", "Services", "Contact" ].map((item) => (
                            <a
                                key={ item }
                                href={ `/${ item.toLowerCase() }` }
                                className={ `font-medium transition ${ theme === "light"
                                    ? "text-gray-700 hover:text-blue-600"
                                    : "text-gray-300 hover:text-blue-400"
                                    }` }
                            >
                                { item }
                            </a>
                        )) }
                        <button
                            onClick={ () => dispatch(toggleTheme()) }
                            className={ `hidden md:block px-3 py-1 text-sm border rounded-lg transition ${ theme === "light"
                                ? "bg-gray-100 hover:bg-gray-200"
                                : "bg-gray-800 hover:bg-gray-700 text-white"
                                }` }
                        >
                            { theme === "light" ? "🌙 Dark" : "☀️ Light" }
                        </button>
                    </div>

                    {/* Theme Toggle + Auth Buttons (Desktop) */ }
                    <div className="hidden md:block px-3  py-1 text-sm space-x-3 ">

                        <a
                            href="/login"
                            className={ `px-4 py-2 border rounded-lg transition ${ theme === "light"
                                ? "text-blue-600 border-blue-600 hover:bg-blue-50"
                                : "text-blue-400 border-blue-400 hover:bg-gray-800"
                                }` }
                        >
                            Login
                        </a>
                        <a
                            href="/signup"
                            className={ `px-4 py-2 rounded-lg transition ${ theme === "light"
                                ? "bg-blue-600 text-white hover:bg-blue-700"
                                : "bg-blue-500 text-white hover:bg-blue-600"
                                }` }
                        >
                            Sign Up
                        </a>
                    </div>

                    {/* Mobile Menu Button */ }
                    <div className="flex md:hidden">
                        <button
                            onClick={ toggleMenu }
                            className="focus:outline-none p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-800"
                        >
                            { isOpen ? <X size={ 26 } /> : <Menu size={ 26 } /> }
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */ }
            { isOpen && (
                <div
                    className={ `md:hidden border-t shadow-md transition-colors duration-300 ${ theme === "light" ? "bg-white" : "bg-gray-900"
                        }` }
                >
                    {/* <Profile /> */}
                    <div className="flex flex-col space-y-4 p-4">
                        { [ "Home", "About", "Services", "Contact" ].map((item) => (
                            <a
                                key={ item }
                                href={ `/${ item.toLowerCase() }` }
                                className={ `transition ${ theme === "light"
                                    ? "text-gray-700 hover:text-blue-600"
                                    : "text-gray-300 hover:text-blue-400"
                                    }` }
                            >
                                { item }
                            </a>
                        )) }

                        {/* Theme Toggle (Mobile) */ }
                        <button
                            onClick={ () => dispatch(toggleTheme()) }
                            className={ `px-3 py-2 rounded-2xl border transition ${ theme === "light"
                                ? "bg-gray-100 hover:bg-gray-200"
                                : "bg-gray-800 hover:bg-gray-700 text-white"
                                }` }
                        >
                            { theme === "light" ? "🌙 Dark" : "☀️ Light" }
                        </button>

                        {/* Auth Buttons (Mobile) */ }
                        <a
                            href="/login"
                            className={ `px-4 py-2 border rounded-lg transition ${ theme === "light"
                                ? "text-blue-600 border-blue-600 hover:bg-blue-50"
                                : "text-blue-400 border-blue-400 hover:bg-gray-800"
                                }` }
                        >
                            Login
                        </a>
                        <a
                            href="/signup"
                            className={ `px-4 w-auto
                             py-2 rounded-lg transition ${ theme === "light"
                                    ? "bg-blue-600 text-white hover:bg-blue-700"
                                    : "bg-blue-500 text-white hover:bg-blue-600"
                                }` }
                        >
                            Sign Up
                        </a>
                    </div>
                </div>
            ) }
        </nav>
    );
};

export default Navbar;
