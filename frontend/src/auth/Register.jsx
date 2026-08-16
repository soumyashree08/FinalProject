import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Registration = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    age: "",
    mobile: "",
    city: "",
    pincode: "",
    degree: "",
    stream: "",
  });
  const [profilepic, setProfilepic] = useState(null);

  // Handle Input Change
  const handleInput = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle Form Submit
const handleForm = async (e) => {
  e.preventDefault();

  const {
    username,
    email,
    password,
    age,
    mobile,
    city,
    pincode,
    degree,
    stream,
  } = form;

  try {

    // Upload profile picture first
    let photoUrl = "";

    if (profilepic) {
      const imageData = new FormData();

      imageData.append("profilepic", profilepic);

      const imageResponse = await axios.post(
        "http://localhost:8085/public/upload",
        imageData
      );

      console.log(
        "Profile picture uploaded:",
        // imageResponse.data
      );

      photoUrl = imageResponse.data.file.path;
    }

    // Create registration data AFTER photoUrl is available
    const reqData = {
      username,
      email,
      password,
      age,
      mobile,
      address: {
        city,
        pincode,
      },
      education: {
        degree,
        stream,
      },
      Photo_model: photoUrl,
    };

    // Register
    const { data } = await axios.post(
      "http://localhost:8085/public/register",
      reqData
    );

    console.log(data);

    toast.success(data.message || "OTP Sent Successfully");

    navigate("/verify-otp", {
      state: {
        email: email,
      },
    });

  } catch (error) {
    console.log(
      "REGISTER ERROR:",
      error.response?.data || error
    );
  }
};
  

  return (
    <div className="min-h-screen bg-black flex justify-center items-center py-10">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-lg border-t-4 border-purple-600 p-8">
        <h2 className="text-3xl font-bold text-center text-purple-700 mb-8">
          Registration Form
        </h2>

        <form className="space-y-8" onSubmit={handleForm}>
          {/* Personal Information */}
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Personal Information
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block font-medium mb-2">Username</label>
                <input
                  type="text"
                  name="username"
                  value={form.username}
                  onChange={handleInput}
                  placeholder="Enter Username"
                  className="w-full border rounded-md p-2 outline-none focus:ring-2 focus:ring-purple-500"
                />

              </div>

              <div>
                <label className="block font-medium mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInput}
                  placeholder="Enter Email"
                  className="w-full border rounded-md p-2 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Password</label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleInput}
                  placeholder="Enter Password"
                  className="w-full border rounded-md p-2 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Age</label>
                <input
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleInput}
                  placeholder="Enter Age"
                  className="w-full border rounded-md p-2 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>



              <div>
                <label className="block font-medium mb-2">Mobile</label>
                <input
                  type="tel"
                  name="mobile"
                  value={form.mobile}
                  onChange={handleInput}
                  placeholder="Enter Mobile Number"
                  className="w-full border rounded-md p-2 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

               <div>
                <label className="block font-medium mb-2">Profile Picture</label>
                <input
                  type="file"
                  name="profilepic"
                  onChange={(e) => setProfilepic(e.target.files[0])}
                  className="w-full border rounded-md p-2 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>

          {/* Address Details */}
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Address Details
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block font-medium mb-2">City</label>
                <input
                  type="text"
                  name="city"
                  value={form.city}
                  onChange={handleInput}
                  placeholder="Enter City"
                  className="w-full border rounded-md p-2 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Pincode</label>
                <input
                  type="text"
                  name="pincode"
                  value={form.pincode}
                  onChange={handleInput}
                  placeholder="Enter Pincode"
                  className="w-full border rounded-md p-2 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>

          {/* Education Details */}
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Education Details
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block font-medium mb-2">Degree</label>
                <input
                  type="text"
                  name="degree"
                  value={form.degree}
                  onChange={handleInput}
                  placeholder="Enter Degree"
                  className="w-full border rounded-md p-2 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Stream</label>
                <input
                  type="text"
                  name="stream"
                  value={form.stream}
                  onChange={handleInput}
                  placeholder="Enter Stream"
                  className="w-full border rounded-md p-2 outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
        
<div className="text-center">
  <button
    type="submit"
    className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-md font-medium"
  >
    Register
  </button>

  <p className="mt-4 text-gray-600">
    Already have an account?{" "}
    <Link
      to="/login"
      className="text-purple-600 font-semibold hover:underline"
    >
      Login
    </Link>
  </p>
</div>
        </form>
      </div>
    </div>
  );
};

export default Registration;