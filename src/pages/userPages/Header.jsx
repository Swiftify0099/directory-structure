import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";

const Header = () => {
    const mode = useSelector((state) => state.theme.mode);
    const carouselRef = useRef(null);

    useEffect(() => {
        const carousel = carouselRef.current;
        let index = 0;
        const slides = carousel.children.length;

        const interval = setInterval(() => {
            index = (index + 1) % slides;
            carousel.scrollTo({
                left: index * 320,
                behavior: "smooth",
            });
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-white mt-6 dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen flex flex-col">
            {/* Header */ }
            <header
                className={ `w-full shadow-sm transition-colors duration-300 
                    ${ mode === "light" ? "bg-white" : "bg-gray-900" }` }
            >

            </header>

            {/* Hero Section */ }
            <section className={ `relative top-10 dark:bg-gray-900 py-20 
            ${ mode === "light" ? "bg-white-800" : "bg-gray-900" }` }>
                <div className="max-w-7xl mx-auto px-6 text-center">
                    <h1 className={ `text-4xl sm:text-5xl font-extrabol
                    ${ mode === "light" ? "text-whit" : "text-amber-200" }` }>
                        Build Modern, Scalable Interfaces
                    </h1>
                    <p className={ `mt-4 text-lg ${ mode === "light" ? "text-gray-600" : "text-gray-400" }` }>

                        We create professional solutions for your digital presence.
                    </p>
                    <div className="mt-6 flex justify-center gap-4">
                        <a
                            href="#"
                            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                        >
                            Get Started
                        </a>
                        <a
                            href="#"
                            className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition"
                        >
                            Learn More
                        </a>
                    </div>
                </div>
            </section>

            {/* Carousel */ }
            <section className={ ` ${ mode === "light" ? "bg-white" : "bg-gray-800" } dark: py-12` }>
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-2xl font-bold text-gray-200 dark:text-white mb-6">
                        Our Work
                    </h2>
                    <div
                        ref={ carouselRef }
                        className="flex space-x-6 overflow-x-hidden scroll-smooth"
                        style={ { scrollbarWidth: "none" } }
                    >
                        { [ 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ].map((i) => (
                            <div
                                key={ i }
                                className="min-w-[300px] h-64 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center text-xl font-bold text-gray-500 dark:text-gray-400"
                            >
                                Slide { i }
                            </div>
                        )) }
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Header;
