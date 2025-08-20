import React, { useState } from "react";
import { useSelector } from "react-redux";

const Signup = () => {
    const mode = useSelector((state) => state.theme.mode);

    const [ formData, setFormData ] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [ e.target.name ]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }
        console.log("Signup Data:", formData);
    };

    return (
        <div
            className={ `h-auto my-14  flex items-center justify-center transition-all duration-500 ${ mode === "light"
                ? "bg-gradient-to-br from-blue-50 to-indigo-100"
                : "bg-gradient-to-br from-gray-900 to-gray-800"
                } p-4` }
        >
            <div
                className={ `w-full max-w-md rounded-2xl shadow-lg overflow-hidden transition-all duration-500 ${ mode === "light" ? "bg-white" : "bg-gray-800"
                    }` }
            >
                {/* Sticky Header */ }
                <div
                    className={ ` top-0 z-10 px-2 py-2 transition-all duration-500 ${ mode === "light"
                        ? "bg-gradient-to-r from-indigo-500 to-blue-500"
                        : "bg-gradient-to-r from-indigo-500 to-blue-500"
                        }` }
                >
                    <h2 className="text-2xl font-bold text-white text-center">
                        Create Account
                    </h2>
                    <p className="text-indigo-100 text-center mt-1">
                        Join us and start your journey
                    </p>
                </div>

                {/* Form */ }
                <form onSubmit={ handleSubmit } className="p-6 space-y-6">
                    { [ "name", "email", "password", "confirmPassword" ].map(
                        (field) => (
                            <div key={ field }>
                                <label
                                    className={ `block text-sm font-medium mb-1 ${ mode === "light"
                                        ? "text-gray-700"
                                        : "text-gray-300"
                                        }` }
                                >
                                    { field === "name"
                                        ? "Full Name"
                                        : field === "email"
                                            ? "Email Address"
                                            : field === "password"
                                                ? "Password"
                                                : "Confirm Password" }
                                </label>
                                <input
                                    type={
                                        field.includes("password")
                                            ? "password"
                                            : field === "email"
                                                ? "email"
                                                : "text"
                                    }
                                    name={ field }
                                    placeholder={
                                        field === "name"
                                            ? "John Doe"
                                            : field === "email"
                                                ? "your@email.com"
                                                : "••••••••"
                                    }
                                    value={ formData[ field ] }
                                    onChange={ handleChange }
                                    required
                                    autoComplete={
                                        field === "password" ? "new-password" :
                                            field === "confirmPassword" ? "new-password" :
                                                field === "email" ? "email" :
                                                    "name"
                                    }
                                    className={ `w-full px-4 py-2 rounded-lg border focus:ring-2 focus:outline-none transition duration-200 ${ mode === "light"
                                        ? "border-gray-300 focus:ring-indigo-400"
                                        : "border-gray-600 focus:ring-yellow-400 bg-gray-700 text-white"
                                        }` }
                                />
                            </div>
                        )
                    ) }

                    {/* Submit Button */ }
                    <button
                        type="submit"
                        className={ `w-full font-semibold py-2 rounded-lg shadow-md transition duration-300 ${ mode === "light"
                            ? "bg-indigo-500 hover:bg-indigo-600 text-white"
                            : "bg-indigo-500 hover:bg-indigo-600 text-white"
                            }` }
                    >
                        Sign Up
                    </button>
                </form>

                {/* Divider */ }
                <div className="px-6">
                    <div className="flex items-center justify-center my-4">
                        <span className="w-full h-px bg-gray-300 dark:bg-gray-600"></span>
                        <span
                            className={ `px-3 text-sm ${ mode === "light"
                                ? "text-gray-500"
                                : "text-gray-400"
                                }` }
                        >
                            OR
                        </span>
                        <span className="w-full h-px bg-gray-300 dark:bg-gray-600"></span>
                    </div>

                    {/* Social Signup */ }
                    <button
                        className={ `w-full flex items-center justify-center gap-2 border py-2 rounded-lg transition duration-200 ${ mode === "light"
                            ? "border-gray-300 hover:bg-gray-50"
                            : "border-gray-600 hover:bg-gray-700 text-white"
                            }` }
                    >
                        <img
                            src="https://www.svgrepo.com/show/475656/google-color.svg"
                            alt="Google"
                            className="w-5 h-5"
                        />
                        Continue with Google
                    </button>
                </div>

                {/* Footer */ }
                <p
                    className={ `text-center text-sm py-6 ${ mode === "light" ? "text-gray-500" : "text-gray-400"
                        }` }
                >
                    Already have an account?{ " " }
                    <a
                        href="/login"
                        className={ `font-medium hover:underline ${ mode === "light"
                            ? "text-indigo-500"
                            : "text-indigo-500"
                            }` }
                    >
                        Sign in
                    </a>
                </p>
            </div>
        </div>
    );
};

export default Signup;
