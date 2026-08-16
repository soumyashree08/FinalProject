import axios from "axios";
import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaHome,
  FaUsers,
  FaBoxOpen,
  FaChartBar,
  FaCog,
  FaBell,
  FaSearch,
  FaSignOutAlt,
} from "react-icons/fa";
import { Link, Outlet } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const hasFetched = useRef(false);

  const token = localStorage.getItem("token");

  const fetchCurrentUser = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:8085/user/myProfile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // console.log(data);
      setUser(data.user);
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message || "Failed to load profile"
      );
    }
  };

  const handleProfileUpload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("profilepic", file);

    try {
      const { data } = await axios.post(
        "http://localhost:8085/public/upload",
        formData
      );

      console.log("Upload response:", data);

      const photoUrl = data.file.path;

      await axios.put(
        "http://localhost:8085/user/update",
        {
          Photo_model: photoUrl,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser((prev) => ({
        ...prev,
        Photo_model: photoUrl,
      }));

      toast.success("Profile photo updated successfully");
    } catch (error) {
      console.log(error);

      toast.error(
        error.response?.data?.message ||
          "Failed to upload profile photo"
      );
    }
  };

  const handleLogout = async () => {
  try {
    const response = await axios.post(
      "http://localhost:8085/user/logout",
      {},
      {
        withCredentials: true,
      }
    );

    if (response.status === 200) {
      toast.success("Logout successful! 👋");

      setTimeout(() => {
        navigate("/", { replace: true });
      }, 1500);
    }
  } catch (error) {
    console.log("Logout Error:", error);

    toast.error(
      error.response?.data?.message || "Logout failed"
    );
  }
};

  useEffect(() => {
    if (hasFetched.current) return;

    hasFetched.current = true;
    fetchCurrentUser();
  }, []);

  /* =====================================================
     ACTIVE SIDEBAR
  ====================================================== */

  const isDashboard =location.pathname === "/dashboard";

  const isProfile =location.pathname === "/dashboard/user";

  const isProduct =location.pathname === "/dashboard/product";

  const isReport = location.pathname === "/dashboard/report";

  const isSettings = location.pathname === "/dashboard/settings";

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">

      {/* =====================================================
          SIDEBAR
      ====================================================== */}

      <aside className="w-64 backdrop-blur-xl text-black flex flex-col border-r border-white/10 shadow-2xl">

        {/* LOGO */}

        <div className="text-center py-6 border-b border-white/10">

          <h1 className="text-2xl font-bold text-black">
            <span className="text-indigo-400">
              Admin
            </span>{" "}
            Panel
          </h1>

          <p className="text-xs text-slate-500 mt-1">
            Management System
          </p>

        </div>


        {/* NAVIGATION */}

        <nav className="flex-1 p-4">

          <p className="text-xs uppercase tracking-widest text-slate-500 px-3 mb-4">
            Main Menu
          </p>

          <ul className="space-y-2">

            {/* DASHBOARD */}

            <Link to="/dashboard">

              <li
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition ${
                  isDashboard
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/20"
                    : "text-slate-600 hover:text-white hover:bg-slate-500"
                }`}
              >
                <FaHome />

                Dashboard
              </li>

            </Link>


            {/* PROFILE */}

            <Link to="/dashboard/user">

              <li
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition ${
                  isProfile
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/20"
                    : "text-slate-600 hover:text-white hover:bg-slate-500"
                }`}
              >
                <FaUsers />

                Profile
              </li>

            </Link>


            {/* PRODUCT */}

            <Link to="/dashboard/product">

              <li
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition ${
                  isProduct
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/20"
                    : "text-slate-600 hover:text-white hover:bg-slate-500"
                }`}
              >
                <FaBoxOpen />

                Products
              </li>

            </Link>


            {/* REPORTS */}
              <Link to="/dashboard/report">
                <li
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition ${
                    isReport
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/20"
                      : "text-slate-600 hover:text-white hover:bg-slate-500"
                  }`}
                >
                  <FaChartBar />
                  Reports
                </li>
              </Link>
                
                
              {/* SETTINGS */}
              <Link to="/dashboard/settings">
                <li
                  className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition ${
                    isSettings
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-600/20"
                      : "text-slate-600 hover:text-white hover:bg-slate-500"
                  }`}
                >
                  <FaCog />
                  Settings
                </li>
              </Link>

                {/* LOGOUT */}

                <li
                  onClick={handleLogout}
                  className="flex items-center gap-3 text-red-500 hover:text-white hover:bg-red-600 p-3 rounded-xl cursor-pointer transition"
                >
                  <FaSignOutAlt />
                  Logout
                </li>

          </ul>

        </nav>

      </aside>


      {/* =====================================================
          MAIN AREA
      ====================================================== */}

      <div className="flex-1">


        {/* =====================================================
            TOP NAVBAR
        ====================================================== */}

        <header className="bg-slate-800 backdrop-blur-xl border-b border-white/10 px-8 py-4 flex justify-between items-center">

          {/* SEARCH */}

          <div className="relative w-80">

            <FaSearch className="absolute left-3 top-3 text-slate-500" />

            <input
              type="text"
              placeholder="Search anything..."
              className="w-full pl-10 py-2.5 bg-slate-800/70 border border-slate-700 text-white placeholder-white rounded-xl outline-none focus:border-indigo-500 transition"
            />

          </div>


          {/* RIGHT SIDE */}

          <div className="flex items-center gap-6">


            {/* NOTIFICATION */}

            <div className="relative">

              <FaBell className="text-xl text-slate-300 cursor-pointer hover:text-white transition" />

              <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-white">

                3

              </span>

            </div>


            {/* PROFILE */}

            <div className="flex items-center gap-3">

              <label className="cursor-pointer">

                <img
                  src={
                    user?.Photo_model ||
                    "/default-profile.png"
                  }
                  alt="Profile"
                  className="w-10 h-10 rounded-full border-2 border-indigo-500"
                />

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleProfileUpload}
                  className="hidden"
                />

              </label>


              <div>

                <h3 className="font-semibold text-white">
                  {user?.username || "Loading..."}
                </h3>

                <p className="text-sm text-slate-400">
                  {user?.role || "User"}
                </p>

              </div>

            </div>


            {/* LOGOUT */}

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white px-4 py-2.5 rounded-xl transition shadow-lg shadow-red-600/20"
            >

              <FaSignOutAlt />

              Logout

            </button>

          </div>

        </header>


        {/* =====================================================
            CHILD PAGES
        ====================================================== */}

        <Outlet />


        {/* =====================================================
            DASHBOARD HOME
            SHOW ONLY WHEN URL IS /dashboard
        ====================================================== */}

        {isDashboard && (

          <main className="p-8 bg-gray-800">


            {/* PAGE TITLE */}

            <div className="mb-8">

              <h1 className="text-3xl font-bold text-white">
                Dashboard
              </h1>

              <p className="text-slate-400 mt-1">
                Welcome back, {user?.username} 👋
              </p>

            </div>


            {/* =================================================
                CARDS
            ================================================== */}

            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">


              {/* USERS */}

              <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl p-6 text-white shadow-xl shadow-indigo-900/30 hover:-translate-y-1 transition">

                <div className="flex justify-between items-center">

                  <p>
                    Users
                  </p>

                  <div className="bg-white/10 p-3 rounded-xl">

                    <FaUsers />

                  </div>

                </div>

                <h2 className="text-3xl font-bold mt-5">
                  2,540
                </h2>

                <p className="text-sm text-indigo-200 mt-2">
                  +12.5% this month
                </p>

              </div>


              {/* PRODUCTS */}

              <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-6 text-white shadow-xl shadow-purple-900/30 hover:-translate-y-1 transition">

                <div className="flex justify-between items-center">

                  <p className="text-purple-200">
                    Products
                  </p>

                  <div className="bg-white/10 p-3 rounded-xl">

                    <FaBoxOpen />

                  </div>

                </div>

                <h2 className="text-3xl font-bold mt-5">
                  850
                </h2>

                <p className="text-sm text-purple-200 mt-2">
                  +8.2% this month
                </p>

              </div>


              {/* ORDERS */}

              <div className="bg-gradient-to-br from-cyan-600 to-blue-700 rounded-2xl p-6 text-white shadow-xl shadow-cyan-900/30 hover:-translate-y-1 transition">

                <div className="flex justify-between items-center">

                  <p className="text-cyan-100">
                    Orders
                  </p>

                  <div className="bg-white/10 p-3 rounded-xl">

                    <FaChartBar />

                  </div>

                </div>

                <h2 className="text-3xl font-bold mt-5">
                  1,240
                </h2>

                <p className="text-sm text-cyan-100 mt-2">
                  +18.4% this month
                </p>

              </div>


              {/* REVENUE */}

              <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-6 text-white shadow-xl shadow-emerald-900/30 hover:-translate-y-1 transition">

                <div className="flex justify-between items-center">

                  <p className="text-emerald-100">
                    Revenue
                  </p>

                  <div className="bg-white/10 p-3 rounded-xl">
                    $
                  </div>

                </div>

                <h2 className="text-3xl font-bold mt-5">
                  $48,650
                </h2>

                <p className="text-sm text-emerald-100 mt-2">
                  +24.6% this month
                </p>

              </div>

            </div>


            {/* =================================================
                REVENUE + QUICK ACTIONS
            ================================================== */}

            <div className="grid lg:grid-cols-3 gap-6 mt-8">


              {/* REVENUE */}

              <div className="lg:col-span-2 bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-xl p-6">

                <div className="flex justify-between items-center mb-6">

                  <div>

                    <h2 className="text-xl font-bold text-white">
                      Revenue Overview
                    </h2>

                    <p className="text-sm text-slate-500 mt-1">
                      Monthly revenue performance
                    </p>

                  </div>

                  <button className="bg-slate-800 text-slate-300 px-4 py-2 rounded-lg text-sm hover:bg-slate-700">
                    This Year
                  </button>

                </div>


                <div className="h-64 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 rounded-xl flex items-center justify-center border border-white/5">

                  <div className="text-center">

                    <h1 className="text-6xl mb-3">
                      📈
                    </h1>

                    <p className="text-slate-400">
                      Revenue Chart
                    </p>

                    <p className="text-2xl font-bold text-white mt-2">
                      $48,650
                    </p>

                  </div>

                </div>

              </div>


              {/* QUICK ACTIONS */}


              <div className="bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-xl p-6">

                <h2 className="text-xl font-bold text-white mb-2">
                  Quick Actions
                </h2>

                <p className="text-sm text-slate-500 mb-6">
                  Manage your platform
                </p>

                <div className="space-y-4">

                  {/* Edit USER */}

                  <button
                    onClick={() => navigate("/dashboard/user")}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl hover:opacity-90 transition shadow-lg"
                  >
                    + Edit User
                  </button>


                  {/* ADD PRODUCT */}

                  <button
                    onClick={() => navigate("/dashboard/product")}
                    className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded-xl hover:opacity-90 transition shadow-lg"
                  >
                    + Add Product
                  </button>


                  {/* VIEW REPORTS */}

                  <button
                    onClick={() => navigate("/dashboard/report")}
                    className="w-full bg-gradient-to-r from-orange-500 to-amber-600 text-white py-3 rounded-xl hover:opacity-90 transition shadow-lg"
                  >
                    View Reports
                  </button>

                </div>

              </div>
            </div>

          </main>

        )}

      </div>

    </div>
  );
};

export default Dashboard;