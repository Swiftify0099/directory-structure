/**
 * ProfessionalFooter.jsx
 * Tailwind CSS based responsive, professional footer with dark mode support.
 */
import React from 'react';
import { useSelector } from "react-redux";
import { CgNotes } from "react-icons/cg";
import { BsShieldLockFill } from "react-icons/bs";
const Footer = () => {
    const mode = useSelector((state) => state.theme.mode);

    return (
        <footer className={ ` top-65 relative ${ mode === "light" ? "bg-white text-gray-700 border-gray-200" : "bg-gray-700 border-gray-800" }   border-t  ` }>
            <div className="max-w-7xl mx-auto px-6 py-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h2 className={ `text-2xl font-bold text-gray-900 ${ mode === "light" ? "text-gray-900" : "text-white" }` }>YourFirm</h2>
                        <p className={ `mt-3 text-sm ${ mode === "light" ? "text-gray-800 " : "text-amber-300" }` }>
                            We design modern, scalable, and accessible interfaces for your business.
                        </p>

                    </div>

                    <div>
                        <h1 className={ `text-lg font-bold ${ mode === "light" ? "text-gray-900" : "text-white" }  ` }>Product</h1>
                        <ul className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li><a href="#" className={ `hover:underline ${ mode === "light" ? "text-gray-900" : "text-gray-200" }` }>Features</a></li>
                            <li><a href="#" className={ `hover:underline ${ mode === "light" ? "text-gray-900" : "text-gray-200" }` }>Pricing</a></li>
                            <li><a href="#" className={ `hover:underline ${ mode === "light" ? "text-gray-900" : "text-gray-200" }` }>Roadmap</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className={ `text-lg  font-bold ${ mode === "light" ? "text-gray-900" : "text-white" }` }>Company</h3>
                        <ul className="mt-3 space-y-2 text-sm items-center text-gray-600 dark:text-gray-400">
                            <li><a href="#" className={ `hover:underline ${ mode === "light" ? "text-gray-900" : "text-gray-200" }` }>About Us</a></li>
                            <li><a href="#" className={ `hover:underline ${ mode === "light" ? "text-gray-900" : "text-gray-200" }` }>Careers</a></li>
                            <li><a href="#" className={ `hover:underline ${ mode === "light" ? "text-gray-900" : "text-gray-200" }` }>Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className={ `text-lg font-bold text-gray-900 dark:text-white ${ mode === "light" ? "text-gray-900" : "text-white" }` }>Resources</h3>
                        <ul className="mt-3 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li><a href="#" className={ `hover:underline ${ mode === "light" ? "text-gray-900" : "text-gray-200" }` }>Docs</a></li>
                            <li><a href="#" className={ `hover:underline ${ mode === "light" ? "text-gray-900" : "text-gray-200" }` }>Community</a></li>
                            <li><a href="#" className={ `hover:underline ${ mode === "light" ? "text-gray-900" : "text-gray-200" }` }>Blog</a></li>
                        </ul>
                    </div>
                </div>

                <div className={ `mt-10 border-t border-gray-200 pt-1 flex flex-col md:flex-row justify-between items-center text-sm ${ mode === "light" ? "text-gray-900" : "text-gray-200" }` }>
                    <p>© { new Date().getFullYear() } YourFirm. All rights reserved...</p>
                    <div className="flex space-x-3  mt-4 md:mt-8">
                        <i className={ `mt-6 w-3 h-10 ${ mode === "light" ? "text-black" : "text-green-400" }` }>  <BsShieldLockFill /></i>
                        <a href="#" className={ `hover:text-gray-900 font-bold mt-4 text-lg ${ mode === "light" ? "text-gray-800" : "text-gray-200" }` }> Privacy</a>
                        <i className={ `mt-6 w-3 h-10 ${ mode === "light" ? "text-black" : "text-green-400" }` }><h3><CgNotes /></h3></i>
                        <button href="#" className={ `hover:text-gray-900 font-bold mt-0 text-lg ${ mode === "light" ? "text-gray-800" : "text-gray-200" }` }>  Policy</button>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;