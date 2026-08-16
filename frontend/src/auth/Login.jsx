import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleInput = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const validateForm = () => {
    const err = {};

    if (!form.email.trim()) {
      err.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)
    ) {
      err.email = "Enter a valid email";
    }

    if (!form.password.trim()) {
      err.password = "Password is required";
    } else if (form.password.length < 6) {
      err.password = "Password must be at least 6 characters";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

 const handleForm = async (e) => {
  e.preventDefault();

  if (!validateForm()) return;

  try {
    // Create request body
    const loginData = {
      email: form.email,
      password: form.password,
    };

    // Send request
    const { data } = await axios.post(
      "http://localhost:8085/public/login",
      loginData
    );

    // console.log(data);

    // Save JWT Token
    localStorage.setItem("token", data.token);

    toast.success("Login Successful", {
      position: "top-center",
      autoClose: 1500,
    });

    // Clear Form
    setForm({
      email: "",
      password: "",
    });

    // Redirect
    navigate("/dashboard");

  } catch (error) {
    console.log(error);

    toast.error(
      error.response?.data?.message || "Invalid Email or Password",
      {
        position: "top-center",
      }
    );
  }
};
 return (
  <div className="relative min-h-screen overflow-hidden flex items-center justify-center px-6">

    {/* BACKGROUND VIDEO */}
   <div className="absolute inset-0 overflow-hidden -z-10">
   <iframe
        className="absolute top-1/2 left-1/2 w-[130%] h-[130%] -translate-x-1/2 -translate-y-1/2 object-cover"
        src="https://www.youtube.com/embed/8vHF48E2jzs?autoplay=1&mute=1&loop=1&controls=0&rel=0&playlist=8vHF48E2jzs
"
        title="Background"
        allow="autoplay"
      />
      <div className="absolute w-full h-full bg-black/50 z-10"></div>
</div>

  


    {/* LOGIN FORM */}
    <div className="relative z-10 bg-white w-full max-w-md p-8 rounded-2xl shadow-2xl">

      <h1 className="text-3xl font-bold text-center text-gray-900">
  Login
</h1>

      <p className="text-center text-gray-600 mt-2">
        Welcome back to ShopHub
      </p>

      <form onSubmit={handleForm} className="mt-8 space-y-5">

        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleInput}
            placeholder="Enter your email"
            className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.email && (
            <p className="text-red-500 mt-1">
              {errors.email}
            </p>
          )}
        </div>


        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Password
          </label>

          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleInput}
            placeholder="Enter your password"
            className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.password && (
            <p className="text-red-500 mt-1">
              {errors.password}
            </p>
          )}
        </div>


        <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition" > Login </button>

      </form>


      <p className="text-center text-gray-600 mt-6">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="text-black font-semibold hover:underline"
        >
          Register
        </Link>
      </p>

    </div>

  </div>
);
};

export default Login;