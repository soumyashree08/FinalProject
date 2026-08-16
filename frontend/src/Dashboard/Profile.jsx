import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  FaUserEdit,
  FaTrash,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaStar,
  FaHeart,
  FaCalendarAlt,
  FaSave,
  FaCheckCircle,
} from "react-icons/fa";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    mobile: "",
    city: "",
  });

  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:8085/user/myprofile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(response.data.user);

      setFormData({
        username: response.data.user.username,
        email: response.data.user.email,
        mobile: response.data.user.mobile || "",
        city: response.data.user.address?.city || "",
      });
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message || "Failed to load profile"
      );
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.put(
        "http://localhost:8085/user/update",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Profile Updated Successfully");

      setUser(response.data.user);

      setEditMode(false);
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message || "Failed to update profile"
      );
    }
  };

  const deleteProfile = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete your profile?"
    );

    if (confirmDelete) {
      try {
        const token = localStorage.getItem("token");

        await axios.delete(
          "http://localhost:8085/user/delete",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        localStorage.removeItem("token");

        toast.success("Profile Deleted Successfully");

        window.location.href = "/login";
      } catch (error) {
        console.log(error);

        toast.error(
          error.response?.data?.message || "Failed to delete profile"
        );
      }
    }
  };

  /* ================= LOADING ================= */

  if (!user) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#0F4C5C] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <h2 className="text-lg font-bold text-[#0F4C5C]">
            Loading Profile...
          </h2>

          <p className="text-gray-500 mt-1 text-sm">
            Please wait while we load your information
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gray-100">

      {/* =====================================================
          HERO SECTION
      ====================================================== */}

      <section className="relative w-full overflow-hidden">


        <div className="absolute h-[152px] inset-0 bg-gradient-to-r from-[#0F4C5C] via-[#176477] to-[#8ea5ab]"></div>

        {/* Decorative circles */}

        <div className="absolute -top-16 -right-20 w-72 h-56 rounded-full bg-white/10"></div>

        <div className="absolute -top-4 -left-20 w-36 h-36 rounded-full bg-white/5"></div>

        <div className="relative w-full px-5 md:px-10 lg:px-16 xl:px-20 py-11">

          <p className="text-white/70 uppercase tracking-[3px] text-xs font-semibold mb-2">
            Account
          </p>

          <h1 className="text-3xl md:text-5xl font-bold text-white">
            My Profile
          </h1>

          <p className="text-white/80 text-sm md:text-base mt-3 max-w-2xl">
            Manage your personal information and account details
            from one place.
          </p>

        </div>

      </section>


      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <main className="w-full px-4 md:px-8 lg:px-12 xl:px-16 pb-10">

        {/* =================================================
            PROFILE HEADER
        ================================================== */}

        <div className="relative -mt-9 w-full">

          <div className="w-full bg-white rounded-2xl shadow-lg p-5 md:p-7">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

              {/* USER INFORMATION */}

              <div className="flex flex-col sm:flex-row items-center gap-5">

                {/* PROFILE IMAGE */}

                <div className="relative">

                  <img
                    src={user.Photo_model}
                    alt="profile"
                    className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-6 border-white shadow-lg bg-gray-200"
                  />

                  <div className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-green-500 border-3 border-white flex items-center justify-center">

                    <FaCheckCircle className="text-white text-xs" />

                  </div>

                </div>


                {/* USER NAME */}

                <div className="text-center sm:text-left">

                  <div className="flex items-center justify-center sm:justify-start gap-2">

                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
                      {user.username}
                    </h2>

                    <FaCheckCircle className="text-green-500 text-sm" />

                  </div>

                  <p className="text-gray-500 mt-1 text-sm">
                    Welcome to your profile
                  </p>

                  <span className="inline-block mt-2 px-3 py-1.5 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
                    ● Active Account
                  </span>

                </div>

              </div>


              {/* ACTION BUTTONS */}

              <div className="flex flex-col sm:flex-row gap-2.5">

                <button
                  onClick={() => setEditMode(!editMode)}
                  className="flex items-center justify-center gap-2 bg-[#0F4C5C] text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-[#093642] transition duration-300 shadow-md"
                >

                  <FaUserEdit />

                  {editMode ? "Cancel" : "Edit Profile"}

                </button>


                <button
                  onClick={deleteProfile}
                  className="flex items-center justify-center gap-2 border border-red-300 text-red-600 px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-red-50 transition duration-300"
                >

                  <FaTrash />

                  Delete Profile

                </button>

              </div>

            </div>


            {/* =================================================
                EDIT PROFILE
            ================================================== */}

            {editMode && (

              <div className="mt-7 bg-gray-50 rounded-xl p-5 md:p-6 border border-gray-200">

                <div className="mb-5">

                  <p className="text-xs uppercase tracking-widest text-[#0F4C5C] font-semibold">
                    Account Settings
                  </p>

                  <h2 className="text-xl font-bold text-gray-800 mt-1">
                    Update Profile
                  </h2>

                  <p className="text-gray-500 mt-1 text-sm">
                    Update your personal information below.
                  </p>

                </div>


                <div className="grid md:grid-cols-2 gap-4">

                  {/* USERNAME */}

                  <div>

                    <label className="block text-sm font-semibold text-gray-600 mb-1.5">
                      Username
                    </label>

                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      placeholder="Username"
                      className="w-full border border-gray-200 bg-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#0F4C5C]/20 focus:border-[#0F4C5C] transition"
                    />

                  </div>


                  {/* EMAIL */}

                  <div>

                    <label className="block text-sm font-semibold text-gray-600 mb-1.5">
                      Email
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email"
                      className="w-full border border-gray-200 bg-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#0F4C5C]/20 focus:border-[#0F4C5C] transition"
                    />

                  </div>


                  {/* MOBILE */}

                  <div>

                    <label className="block text-sm font-semibold text-gray-600 mb-1.5">
                      Mobile
                    </label>

                    <input
                      type="text"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="Mobile"
                      className="w-full border border-gray-200 bg-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#0F4C5C]/20 focus:border-[#0F4C5C] transition"
                    />

                  </div>


                  {/* CITY */}

                  <div>

                    <label className="block text-sm font-semibold text-gray-600 mb-1.5">
                      City
                    </label>

                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="City"
                      className="w-full border border-gray-200 bg-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#0F4C5C]/20 focus:border-[#0F4C5C] transition"
                    />

                  </div>

                </div>


                <button
                  onClick={updateProfile}
                  className="mt-5 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition duration-300"
                >

                  <FaSave />

                  Save Changes

                </button>

              </div>

            )}

          </div>

        </div>


        {/* =================================================
            INFORMATION CARDS
        ================================================== */}

        <div className="grid lg:grid-cols-2 gap-5 mt-6">


          {/* PERSONAL INFORMATION */}

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 md:p-6">

            <div className="flex items-center justify-between mb-5">

              <div>

                <p className="text-[11px] uppercase tracking-widest text-[#0F4C5C] font-bold">
                  Profile
                </p>

                <h2 className="text-xl font-bold text-gray-800 mt-1">
                  Personal Information
                </h2>

              </div>

              <div className="w-10 h-10 bg-[#0F4C5C]/10 rounded-lg flex items-center justify-center">

                <FaUserEdit className="text-[#0F4C5C] text-lg" />

              </div>

            </div>


            <div className="space-y-4">


              {/* EMAIL */}

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">

                  <FaEnvelope className="text-[#0F4C5C] text-sm" />

                </div>

                <div className="min-w-0">

                  <p className="text-[11px] text-gray-400 uppercase tracking-wide">
                    Email Address
                  </p>

                  <p className="text-gray-700 font-medium text-sm break-all">
                    {user.email}
                  </p>

                </div>

              </div>


              {/* MOBILE */}

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">

                  <FaPhone className="text-[#0F4C5C] text-sm" />

                </div>

                <div>

                  <p className="text-[11px] text-gray-400 uppercase tracking-wide">
                    Mobile Number
                  </p>

                  <p className="text-gray-700 font-medium text-sm">
                    {user.mobile || "Not Added"}
                  </p>

                </div>

              </div>


              {/* CITY */}

              <div className="flex items-center gap-3">

                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center flex-shrink-0">

                  <FaMapMarkerAlt className="text-[#0F4C5C] text-sm" />

                </div>

                <div>

                  <p className="text-[11px] text-gray-400 uppercase tracking-wide">
                    Location
                  </p>

                  <p className="text-gray-700 font-medium text-sm">
                    {user.address?.city || "India"}
                  </p>

                </div>

              </div>

            </div>

          </div>


          {/* ACCOUNT INFORMATION */}

          <div className="bg-[#0F4C5C] rounded-xl shadow-sm p-5 md:p-6 text-white">

            <div className="flex items-center justify-between mb-5">

              <div>

                <p className="text-[11px] uppercase tracking-widest text-white/60 font-bold">
                  Account
                </p>

                <h2 className="text-xl font-bold mt-1">
                  Account Information
                </h2>

              </div>

              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">

                <FaCheckCircle className="text-lg" />

              </div>

            </div>


            <div className="space-y-3">

              <div className="bg-white/10 rounded-lg p-3.5 flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <FaCheckCircle className="text-sm" />

                  <span className="text-sm">
                    Account Status
                  </span>

                </div>

                <span className="font-semibold text-sm">
                  Active
                </span>

              </div>


              <div className="bg-white/10 rounded-lg p-3.5 flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <FaStar className="text-sm" />

                  <span className="text-sm">
                    Reviews
                  </span>

                </div>

                <span className="font-semibold text-sm">
                  8
                </span>

              </div>


              <div className="bg-white/10 rounded-lg p-3.5 flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <FaHeart className="text-sm" />

                  <span className="text-sm">
                    Saved Items
                  </span>

                </div>

                <span className="font-semibold text-sm">
                  15
                </span>

              </div>

            </div>

          </div>

        </div>


        {/* =================================================
            ACCOUNT OVERVIEW
        ================================================== */}

        <section className="mt-8">

          <div className="mb-5">

            <p className="text-xs uppercase tracking-[3px] text-[#0F4C5C] font-bold">
              Overview
            </p>

            <h2 className="text-2xl font-bold text-gray-800 mt-1">
              Account Overview
            </h2>

            <p className="text-gray-500 mt-1 text-sm">
              A quick summary of your account.
            </p>

          </div>


          <div className="grid md:grid-cols-3 gap-5">


            {/* STATUS */}

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-lg hover:-translate-y-1 transition duration-300">

              <div className="w-12 h-12 bg-[#0F4C5C]/10 rounded-xl flex items-center justify-center mb-4">

                <FaUserEdit className="text-xl text-[#0F4C5C]" />

              </div>

              <h3 className="text-2xl font-bold text-gray-800">
                Active
              </h3>

              <p className="text-gray-500 mt-1 text-sm">
                Account Status
              </p>

            </div>


            {/* REVIEWS */}

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-lg hover:-translate-y-1 transition duration-300">

              <div className="w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center mb-4">

                <FaStar className="text-xl text-yellow-500" />

              </div>

              <h3 className="text-2xl font-bold text-gray-800">
                8
              </h3>

              <p className="text-gray-500 mt-1 text-sm">
                Reviews
              </p>

            </div>


            {/* MEMBER */}

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-lg hover:-translate-y-1 transition duration-300">

              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">

                <FaCalendarAlt className="text-xl text-green-600" />

              </div>

              <h3 className="text-2xl font-bold text-gray-800">
                2026
              </h3>

              <p className="text-gray-500 mt-1 text-sm">
                Member Since
              </p>

            </div>

          </div>

        </section>


        {/* =================================================
            BOTTOM SECTION
        ================================================== */}

        <div className="mt-8 bg-gradient-to-r from-[#0F4C5C] to-[#176477] rounded-xl p-5 md:p-7 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div>

            <h2 className="text-xl font-bold">
              Keep your profile updated
            </h2>

            <p className="text-white/70 mt-1 text-sm">
              Make sure your personal information is always accurate.
            </p>

          </div>


          <button
            onClick={() => setEditMode(true)}
            className="flex items-center justify-center gap-2 bg-white text-[#0F4C5C] px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-gray-100 transition duration-300"
          >

            <FaUserEdit />

            Edit Profile

          </button>

        </div>

      </main>

    </div>
  );
};

export default Profile;