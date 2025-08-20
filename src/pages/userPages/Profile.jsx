import React, { useState, useRef, useEffect } from "react";

const Profile = () => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
   
  const dropdownRef = useRef(null);

   
    
  // Sample user data
  const userData = {
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    role: "Software Developer",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    joinDate: "January 2023",
  };

  // Dropdown menu options
  const dropdownOptions = [
    { id: 1, label: "Update Profile", icon: "📝" },
    { id: 2, label: "Change Avatar", icon: "🖼️" },
    { id: 3, label: "Settings", icon: "⚙️" },
    { id: 4, label: "Help & Support", icon: "❓" },
    { id: 5, label: "Logout", icon: "🚪", isDanger: true },
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="h-auto bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-6">
      {/* Navbar */}
      <nav className="bg-white rounded-xl shadow-md p-4 mb-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <span className="font-bold text-xl text-indigo-800 hidden sm:inline-block">
            ProfileApp
          </span>
        </div>

        {/* Actions (Notifications + Profile dropdown) */}
        <div className="flex items-center space-x-4">
          {/* Notification button */}
          <button className="relative p-2 text-gray-600 hover:text-indigo-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 
                00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 
                6 11v3.159c0 .538-.214 1.055-.595 
                1.436L4 17h5m6 0v1a3 3 0 
                11-6 0v-1m6 0H9"
              />
            </svg>
            {/* Red dot notification */}
            <span className="absolute top-0 right-0 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
          </button>

          {/* Profile dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              className="flex items-center justify-center w-10 h-10 rounded-full overflow-hidden border-2 border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              <img
                src={userData.avatar}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </button>

            {/* Dropdown menu */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 z-50">
                {/* User info */}
                <div className="px-4 py-3">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {userData.name}
                  </p>
                  <p className="text-sm text-gray-500 truncate">
                    {userData.email}
                  </p>
                </div>

                {/* Options */}
                <div className="py-1">
                  {dropdownOptions.map((option) => (
                    <button
                      key={option.id}
                      className={`w-full text-left px-4 py-2 text-sm flex items-center space-x-2 ${
                        option.isDanger
                          ? "text-red-600 hover:bg-red-100"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <span className="text-base">{option.icon}</span>
                      <span>{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main Profile Section */}
      <div className="bg-white rounded-xl max-sm:hidden md:block shadow-md p-6 max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-indigo-800 mb-2">User Profile</h1>
        <p className="text-gray-600 mb-6">
          Manage your profile settings and account preferences
        </p>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Left side: Profile image */}
          <div className="md:w-1/3 flex flex-col items-center">
            <div className="relative mb-4">
              <img
                src={userData.avatar}
                alt="Profile"
                className="w-48 h-48 rounded-full object-cover border-4 border-indigo-200 shadow-lg"
              />
              <button className="absolute bottom-2 right-2 bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M4 5a2 2 0 00-2 
                    2v8a2 2 0 002 
                    2h12a2 2 0 
                    002-2V7a2 2 0 
                    00-2-2h-1.586a1 
                    1 0 01-.707-.293l-1.121-1.121A2 
                    2 0 0011.172 
                    3H8.828a2 2 0 
                    00-1.414.586L6.293 
                    4.707A1 1 0 
                    015.586 5H4zm6 
                    9a3 3 0 100-6 
                    3 3 0 000 6z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
            <h2 className="text-xl font-semibold text-gray-800">
              {userData.name}
            </h2>
            <p className="text-gray-600">{userData.role}</p>
            <p className="text-sm text-gray-500 mt-2">
              Member since {userData.joinDate}
            </p>
          </div>

          {/* Right side: Details */}
          <div className="md:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  {userData.name}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  {userData.email}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  +1 (555) 123-4567
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  San Francisco, CA
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Bio
                </label>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 h-24">
                  Passionate software developer with expertise in React.js and
                  Node.js. Love to create amazing user experiences.
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <button className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path d="M13.586 3.586a2 2 0 
                  112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 
                  5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
                Edit Profile
              </button>
              <button className="bg-white text-gray-700 px-5 py-2 rounded-lg font-medium border border-gray-300 hover:bg-gray-50 transition-colors">
                Change Password
              </button>
              <button className="bg-white text-red-600 px-5 py-2 rounded-lg font-medium border border-red-200 hover:bg-red-50 transition-colors">
                Deactivate Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
