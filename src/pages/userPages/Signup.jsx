import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const Signup = () => {
  const mode = useSelector((state) => state.theme.mode);

  const [designations, setDesignations] = useState([]); // ✅ renamed state
  const [formData, setFormData] = useState({
    f_name: "",
    l_name: "",
    design_id: "",
    email: "",
    mobile_no: "",
    birth_date: "",
    photo: "",
    password: "",
  });

  // ✅ Fetch designations properly
  useEffect(() => {
    const fetchDesignations = async () => {
      try {
        const { data } = await axios.get("http://localhost:3000/api/designations");
        setDesignations(data);
      } catch (error) {
        console.error("Error fetching designations:", error);
      }
    };
    fetchDesignations();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "photo" && files.length > 0) {
      setFormData({ ...formData, photo: files[0] }); // Save file object
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Signup Data:", formData);
  };

  return (
    <div
      className={`h-auto my-14 flex items-center justify-center transition-all duration-500 ${
        mode === "light"
          ? "bg-gradient-to-br from-blue-50 to-indigo-100"
          : "bg-gradient-to-br from-gray-900 to-gray-800"
      } p-4`}
    >
      <div
        className={`w-full max-w-md rounded-2xl shadow-lg overflow-hidden transition-all duration-500 ${
          mode === "light" ? "bg-white" : "bg-gray-800"
        }`}
      >
        {/* Header */}
        <div className="top-0 z-10 px-2 py-2 bg-gradient-to-r from-indigo-500 to-blue-500">
          <h2 className="text-2xl font-bold text-white text-center">
            Create Account
          </h2>
          <p className="text-indigo-100 text-center mt-1">
            Join us and start your journey
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* First Name */}
          <div>
            <label
              className={`block text-sm font-medium mb-1 ${
                mode === "light" ? "text-gray-700" : "text-gray-300"
              }`}
            >
              First Name
            </label>
            <input
              type="text"
              name="f_name"
              placeholder="John"
              value={formData.f_name}
              onChange={handleChange}
              required
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:outline-none ${
                mode === "light"
                  ? "border-gray-300 focus:ring-indigo-400"
                  : "border-gray-600 focus:ring-yellow-400 bg-gray-700 text-white"
              }`}
            />
          </div>

          {/* Last Name */}
          <div>
            <label
              className={`block text-sm font-medium mb-1 ${
                mode === "light" ? "text-gray-700" : "text-gray-300"
              }`}
            >
              Last Name
            </label>
            <input
              type="text"
              name="l_name"
              placeholder="Doe"
              value={formData.l_name}
              onChange={handleChange}
              required
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:outline-none ${
                mode === "light"
                  ? "border-gray-300 focus:ring-indigo-400"
                  : "border-gray-600 focus:ring-yellow-400 bg-gray-700 text-white"
              }`}
            />
          </div>

               
          {/* Designation Dropdown */}
          <div>
            <label
              className={`block text-sm font-medium mb-1 ${
                mode === "light" ? "text-gray-700" : "text-gray-300"
              }`}
            >
              Designation
            </label>
            <select
              name="design_id"
              value={formData.design_id}
              onChange={handleChange}
              required
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:outline-none ${
                mode === "light"
                  ? "border-gray-300 focus:ring-indigo-400"
                  : "border-gray-600 focus:ring-yellow-400 bg-gray-700 text-white"
              }`}
            >
              <option value="">-- Select Designation --</option>
              {designations.map((item) => (
                <option key={item.design_id} value={item.id}>
                  {item.designation}
                </option>
              ))}
            </select>
          </div>

          {/* Email */}
          <div>
            <label
              className={`block text-sm font-medium mb-1 ${
                mode === "light" ? "text-gray-700" : "text-gray-300"
              }`}
            >
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:outline-none ${
                mode === "light"
                  ? "border-gray-300 focus:ring-indigo-400"
                  : "border-gray-600 focus:ring-yellow-400 bg-gray-700 text-white"
              }`}
            />
                  </div>
                  

          {/* Mobile Number */}
          <input
  type="text"
  name="mobile_no"
  placeholder="Enter Mobile Number"
  value={formData.mobile_no}
  onChange={handleChange}
  required
  autoComplete="tel"   // ✅ Added this
  className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:outline-none ${
    mode === "light"
      ? "border-gray-300 focus:ring-indigo-400"
      : "border-gray-600 focus:ring-yellow-400 bg-gray-700 text-white"
  }`}
/>

          {/* Birth Date */}
          <div>
            <label
              className={`block text-sm font-medium mb-1 ${
                mode === "light" ? "text-gray-700" : "text-gray-300"
              }`}
            >
              Birth Date
            </label>
            <input
              type="date"
              name="birth_date"
              value={formData.birth_date}
              onChange={handleChange}
              required
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:outline-none ${
                mode === "light"
                  ? "border-gray-300 focus:ring-indigo-400"
                  : "border-gray-600 focus:ring-yellow-400 bg-gray-700 text-white"
              }`}
            />
          </div>

          {/* Profile Photo */}
          <div>
            <label
              className={`block text-sm font-medium mb-1 ${
                mode === "light" ? "text-gray-700" : "text-gray-300"
              }`}
            >
              Profile Photo
            </label>
            <input
              type="file"
              name="photo"
              accept="image/*"
              onChange={handleChange}
              required
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:outline-none ${
                mode === "light"
                  ? "border-gray-300 focus:ring-indigo-400"
                  : "border-gray-600 focus:ring-yellow-400 bg-gray-700 text-white"
              }`}
            />
          </div>

          {/* Password */}
          <div>
            <label
              className={`block text-sm font-medium mb-1 ${
                mode === "light" ? "text-gray-700" : "text-gray-300"
              }`}
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              className={`w-full px-4 py-2 rounded-lg border focus:ring-2 focus:outline-none ${
                mode === "light"
                  ? "border-gray-300 focus:ring-indigo-400"
                  : "border-gray-600 focus:ring-yellow-400 bg-gray-700 text-white"
              }`}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full font-semibold py-2 rounded-lg shadow-md bg-indigo-500 hover:bg-indigo-600 text-white"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
