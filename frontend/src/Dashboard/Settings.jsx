import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

import {
  FaUser,
  FaBell,
  FaLock,
  FaPalette,
  FaGlobe,
  FaSave,
  FaEye,
  FaEyeSlash,
  FaCheckCircle,
  FaMoon,
  FaSun,
  FaArrowLeft,
  FaChevronRight,
} from "react-icons/fa";

const API_URL = "http://localhost:8085";

const Settings = () => {
  /*
  =====================================================
  ACTIVE TAB
  =====================================================
  */

  const [activeTab, setActiveTab] = useState(null);

  const [loadingProfile, setLoadingProfile] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  /*
  =====================================================
  PROFILE + SETTINGS
  =====================================================
  */

  const [settings, setSettings] = useState({
    username: "",
    email: "",
    mobile: "",
    city: "",

    notifications: true,
    emailNotifications: true,

    theme: localStorage.getItem("theme") || "dark",
    language: localStorage.getItem("language") || "English",
  });

  const [user, setUser] = useState(null);

  /*
  =====================================================
  PASSWORD
  =====================================================
  */

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  /*
  =====================================================
  TABS
  =====================================================
  */

  const tabs = [
    {
      id: "profile",
      name: "Profile Settings",
      description: "Manage your personal account information",
      icon: <FaUser />,
      iconBg: "bg-indigo-500/10",
      iconColor: "text-indigo-400",
    },
    {
      id: "notifications",
      name: "Notifications",
      description: "Control push and email notifications",
      icon: <FaBell />,
      iconBg: "bg-purple-500/10",
      iconColor: "text-purple-400",
    },
    {
      id: "security",
      name: "Security",
      description: "Manage your password and account security",
      icon: <FaLock />,
      iconBg: "bg-red-500/10",
      iconColor: "text-red-400",
    },
    {
      id: "appearance",
      name: "Appearance",
      description: "Change your dashboard theme",
      icon: <FaPalette />,
      iconBg: "bg-pink-500/10",
      iconColor: "text-pink-400",
    },
    {
      id: "language",
      name: "Language",
      description: "Select your preferred language",
      icon: <FaGlobe />,
      iconBg: "bg-cyan-500/10",
      iconColor: "text-cyan-400",
    },
  ];

  /*
  =====================================================
  GET PROFILE
  =====================================================
  */

  useEffect(() => {
    getProfile();
  }, []);

  const getProfile = async () => {
    try {
      setLoadingProfile(true);

      const token = localStorage.getItem("token");

      if (!token) {
        toast.error("Please login again");
        setLoadingProfile(false);
        return;
      }

      const response = await axios.get(
        `${API_URL}/user/myprofile`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const currentUser = response.data.user;

      setUser(currentUser);

      setSettings((prev) => ({
        ...prev,
        username: currentUser.username || "",
        email: currentUser.email || "",
        mobile: currentUser.mobile || "",
        city:
          currentUser.address?.city ||
          currentUser.city ||
          "",
      }));

      localStorage.setItem(
        "currentUser",
        JSON.stringify(currentUser)
      );

      window.dispatchEvent(
        new Event("userProfileUpdated")
      );
    } catch (error) {
      console.error("Profile error:", error);

      toast.error(
        error.response?.data?.message ||
          "Unable to load profile"
      );
    } finally {
      setLoadingProfile(false);
    }
  };

  /*
  =====================================================
  HANDLE SETTINGS INPUT
  =====================================================
  */

  const handleSettingsChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setSettings((prev) => ({
      ...prev,

      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  /*
  =====================================================
  UPDATE PROFILE
  =====================================================
  */

  const updateProfile = async () => {
    try {
      setSavingProfile(true);

      const token = localStorage.getItem("token");

      if (!token) {
        toast.error("Please login again");
        return;
      }

      const response = await axios.put(
        `${API_URL}/user/update`,
        {
          username: settings.username,
          email: settings.email,
          mobile: settings.mobile,
          city: settings.city,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedUser = response.data.user;

      setUser(updatedUser);

      setSettings((prev) => ({
        ...prev,

        username:
          updatedUser.username || "",

        email:
          updatedUser.email || "",

        mobile:
          updatedUser.mobile || "",

        city:
          updatedUser.address?.city ||
          updatedUser.city ||
          "",
      }));

      localStorage.setItem(
        "currentUser",
        JSON.stringify(updatedUser)
      );

      window.dispatchEvent(
        new Event("userProfileUpdated")
      );

      toast.success(
        "Profile updated successfully"
      );
    } catch (error) {
      console.error(
        "Update profile error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Failed to update profile"
      );
    } finally {
      setSavingProfile(false);
    }
  };

  /*
  =====================================================
  SAVE NOTIFICATIONS
  =====================================================
  */

  const saveNotifications = () => {
    const oldSettings =
      JSON.parse(
        localStorage.getItem("settings") ||
          "{}"
      );

    const newSettings = {
      ...oldSettings,

      notifications:
        settings.notifications,

      emailNotifications:
        settings.emailNotifications,

      theme:
        settings.theme,

      language:
        settings.language,
    };

    localStorage.setItem(
      "settings",
      JSON.stringify(newSettings)
    );

    window.dispatchEvent(
      new Event("settingsUpdated")
    );

    toast.success(
      "Notification settings saved"
    );
  };

  /*
  =====================================================
  APPLY THEME
  =====================================================
  */

  const applyTheme = (theme) => {
    setSettings((prev) => ({
      ...prev,
      theme,
    }));

    localStorage.setItem(
      "theme",
      theme
    );

    if (theme === "light") {
      document.documentElement.classList.remove(
        "dark"
      );

      document.body.classList.remove(
        "bg-gray-800",
        "bg-slate-900",
        "text-white"
      );

      document.body.classList.add(
        "bg-gray-100",
        "text-gray-900"
      );
    } else {
      document.documentElement.classList.add(
        "dark"
      );

      document.body.classList.remove(
        "bg-gray-100",
        "text-gray-900"
      );

      document.body.classList.add(
        "bg-gray-800",
        "text-white"
      );
    }

    window.dispatchEvent(
      new CustomEvent(
        "themeChanged",
        {
          detail: theme,
        }
      )
    );

    window.dispatchEvent(
      new Event("settingsUpdated")
    );

    toast.success(
      `${
        theme === "light"
          ? "Light"
          : "Dark"
      } theme applied`
    );
  };

  /*
  =====================================================
  LANGUAGE
  =====================================================
  */

  const changeLanguage = (language) => {
    setSettings((prev) => ({
      ...prev,
      language,
    }));

    localStorage.setItem(
      "language",
      language
    );

    window.dispatchEvent(
      new CustomEvent(
        "languageChanged",
        {
          detail: language,
        }
      )
    );

    window.dispatchEvent(
      new Event("settingsUpdated")
    );

    toast.success(
      `Language changed to ${language}`
    );
  };

  /*
  =====================================================
  SAVE LANGUAGE
  =====================================================
  */

  const saveLanguage = () => {
    localStorage.setItem(
      "language",
      settings.language
    );

    window.dispatchEvent(
      new CustomEvent(
        "languageChanged",
        {
          detail: settings.language,
        }
      )
    );

    toast.success(
      "Language saved successfully"
    );
  };

  /*
  =====================================================
  PASSWORD INPUT
  =====================================================
  */

  const handlePasswordChange = (e) => {
    setPassword((prev) => ({
      ...prev,

      [e.target.name]:
        e.target.value,
    }));
  };

  /*
  =====================================================
  CHANGE PASSWORD
  =====================================================
  */

  const changePassword = async () => {
    if (
      !password.current ||
      !password.newPassword ||
      !password.confirm
    ) {
      toast.error(
        "Please fill all password fields"
      );
      return;
    }

    if (
      password.newPassword !==
      password.confirm
    ) {
      toast.error(
        "New passwords do not match"
      );
      return;
    }

    if (
      password.newPassword.length < 6
    ) {
      toast.error(
        "Password must contain at least 6 characters"
      );
      return;
    }

    try {
      setChangingPassword(true);

      const token =
        localStorage.getItem("token");

      if (!token) {
        toast.error(
          "Please login again"
        );
        return;
      }

      await axios.put(
        `${API_URL}/user/change-password`,
        {
          currentPassword:
            password.current,

          newPassword:
            password.newPassword,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      toast.success(
        "Password changed successfully"
      );

      setPassword({
        current: "",
        newPassword: "",
        confirm: "",
      });

      setShowCurrent(false);
      setShowNew(false);
      setShowConfirm(false);
    } catch (error) {
      console.error(
        "Change password error:",
        error
      );

      toast.error(
        error.response?.data?.message ||
          "Failed to change password"
      );
    } finally {
      setChangingPassword(false);
    }
  };

  /*
  =====================================================
  LOAD SAVED FRONTEND SETTINGS
  =====================================================
  */

  useEffect(() => {
    const savedSettings =
      JSON.parse(
        localStorage.getItem(
          "settings"
        ) || "{}"
      );

    const savedTheme =
      localStorage.getItem(
        "theme"
      );

    const savedLanguage =
      localStorage.getItem(
        "language"
      );

    setSettings((prev) => ({
      ...prev,

      notifications:
        savedSettings.notifications ??
        prev.notifications,

      emailNotifications:
        savedSettings.emailNotifications ??
        prev.emailNotifications,

      theme:
        savedTheme ||
        savedSettings.theme ||
        prev.theme,

      language:
        savedLanguage ||
        savedSettings.language ||
        prev.language,
    }));

    const theme =
      savedTheme ||
      savedSettings.theme ||
      "dark";

    if (theme === "light") {
      document.documentElement.classList.remove(
        "dark"
      );

      document.body.classList.remove(
        "bg-gray-800",
        "text-white"
      );

      document.body.classList.add(
        "bg-gray-100",
        "text-gray-900"
      );
    } else {
      document.documentElement.classList.add(
        "dark"
      );

      document.body.classList.remove(
        "bg-gray-100",
        "text-gray-900"
      );

      document.body.classList.add(
        "bg-gray-800",
        "text-white"
      );
    }
  }, []);

  /*
  =====================================================
  CURRENT TAB DATA
  =====================================================
  */

  const currentTab = tabs.find(
    (tab) => tab.id === activeTab
  );

  /*
  =====================================================
  RENDER
  =====================================================
  */

  return (
    <div
      className={`min-h-screen p-4 md:p-6 lg:p-8 transition-colors duration-300 ${
        settings.theme === "light"
          ? "bg-gray-100 text-gray-900"
          : "bg-gray-800 text-white"
      }`}
    >

      {/* HEADER */}

      <div className="mb-6">

        <p className="text-indigo-400 text-xs uppercase tracking-widest font-semibold">
          Configuration
        </p>

        <h1 className="text-3xl font-bold mt-1">
          Settings
        </h1>

        <p
          className={`mt-1 text-sm ${
            settings.theme === "light"
              ? "text-gray-500"
              : "text-slate-400"
          }`}
        >
          Manage your account preferences
          and application settings.
        </p>

      </div>


      {/* =================================================
          IF NO OPTION IS SELECTED
      ================================================= */}

      {activeTab === null && (

        <div className="max-w-4xl mx-auto">

          <div
            className={`border rounded-2xl shadow-xl p-4 md:p-6 ${
              settings.theme === "light"
                ? "bg-white border-gray-200"
                : "bg-slate-900/80 border-white/10"
            }`}
          >

            <div className="mb-5">

              <h2 className="text-xl font-bold">
                Settings
              </h2>

              <p
                className={`text-sm mt-1 ${
                  settings.theme === "light"
                    ? "text-gray-500"
                    : "text-slate-400"
                }`}
              >
                Choose an option to manage
                your account.
              </p>

            </div>


            <div className="space-y-3">

              {tabs.map((tab) => (

                <button
                  key={tab.id}
                  onClick={() =>
                    setActiveTab(tab.id)
                  }
                  className={`w-full flex items-center justify-between gap-4 rounded-xl border p-4 md:p-5 text-left transition-all duration-200 group ${
                    settings.theme === "light"
                      ? "bg-gray-50 border-gray-200 hover:border-indigo-400 hover:bg-indigo-50"
                      : "bg-slate-800/70 border-slate-700 hover:border-indigo-500 hover:bg-slate-800"
                  }`}
                >

                  <div className="flex items-center gap-4">

                    <div
                      className={`w-12 h-12 md:w-14 md:h-14 rounded-xl flex items-center justify-center text-xl ${tab.iconBg} ${tab.iconColor}`}
                    >
                      {tab.icon}
                    </div>

                    <div>

                      <h3
                        className={`text-base md:text-lg font-semibold ${
                          settings.theme === "light"
                            ? "text-gray-800"
                            : "text-white"
                        }`}
                      >
                        {tab.name}
                      </h3>

                      <p
                        className={`text-sm mt-1 ${
                          settings.theme === "light"
                            ? "text-gray-500"
                            : "text-slate-400"
                        }`}
                      >
                        {tab.description}
                      </p>

                    </div>

                  </div>


                  <FaChevronRight
                    className={`text-sm transition-transform duration-200 group-hover:translate-x-1 ${
                      settings.theme === "light"
                        ? "text-gray-400"
                        : "text-slate-500"
                    }`}
                  />

                </button>

              ))}

            </div>

          </div>

        </div>

      )}


      {/* =================================================
          SELECTED SETTING
      ================================================= */}

      {activeTab !== null && (

        <div className="max-w-5xl mx-auto">

          {/* BACK BUTTON */}

          <button
            onClick={() => setActiveTab(null)}
            className={`mb-4 flex items-center gap-2 text-sm font-medium transition ${
              settings.theme === "light"
                ? "text-gray-600 hover:text-indigo-600"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <FaArrowLeft />
            Back to Settings
          </button>


          {/* =================================================
              PROFILE
          ================================================= */}

          {activeTab === "profile" && (

            <div
              className={`border rounded-2xl shadow-xl p-5 md:p-7 ${
                settings.theme === "light"
                  ? "bg-white border-gray-200"
                  : "bg-slate-900/80 border-white/10"
              }`}
            >

              <div className="flex items-center gap-3 mb-6">

                <div className="w-11 h-11 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                  <FaUser className="text-indigo-400" />
                </div>

                <div>

                  <h2 className="text-xl font-bold">
                    Profile Settings
                  </h2>

                  <p className="text-sm text-slate-500">
                    Update your account information.
                  </p>

                </div>

              </div>


              {loadingProfile ? (

                <div className="py-10 text-center text-slate-500">
                  Loading profile...
                </div>

              ) : (

                <>

                  {user && (

                    <div
                      className={`mb-6 rounded-xl p-5 border ${
                        settings.theme === "light"
                          ? "bg-gray-50 border-gray-200"
                          : "bg-slate-800 border-slate-700"
                      }`}
                    >

                      <div className="flex items-center gap-4 mb-5">

                        {user.Photo_model ? (

                          <img
                            src={user.Photo_model}
                            alt="Profile"
                            className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
                          />

                        ) : (

                          <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center">
                            <FaUser className="text-indigo-500 text-2xl" />
                          </div>

                        )}


                        <div>

                          <div className="flex items-center gap-2">

                            <h3
                              className={`text-xl font-bold ${
                                settings.theme === "light"
                                  ? "text-gray-800"
                                  : "text-white"
                              }`}
                            >
                              {user.username}
                            </h3>

                            <FaCheckCircle className="text-green-500" />

                          </div>

                          <p className="text-sm text-gray-500 mt-1">
                            Welcome to your profile
                          </p>

                          <span className="inline-block mt-2 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
                            ● Active Account
                          </span>

                        </div>

                      </div>


                      <div className="grid md:grid-cols-3 gap-4">

                        <div className="flex items-center gap-3">

                          <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                            <span className="text-indigo-400 text-sm">
                              @
                            </span>
                          </div>

                          <div className="min-w-0">

                            <p className="text-[10px] uppercase tracking-wide text-gray-400">
                              Email
                            </p>

                            <p className="text-sm font-medium break-all">
                              {user.email}
                            </p>

                          </div>

                        </div>


                        <div className="flex items-center gap-3">

                          <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                            <span className="text-indigo-400 text-sm">
                              ☎
                            </span>
                          </div>

                          <div>

                            <p className="text-[10px] uppercase tracking-wide text-gray-400">
                              Mobile
                            </p>

                            <p className="text-sm font-medium">
                              {user.mobile || "Not Added"}
                            </p>

                          </div>

                        </div>


                        <div className="flex items-center gap-3">

                          <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                            <span className="text-indigo-400 text-sm">
                              ●
                            </span>
                          </div>

                          <div>

                            <p className="text-[10px] uppercase tracking-wide text-gray-400">
                              Location
                            </p>

                            <p className="text-sm font-medium">
                              {user.address?.city ||
                                user.city ||
                                "India"}
                            </p>

                          </div>

                        </div>

                      </div>

                    </div>

                  )}


                  <div className="grid md:grid-cols-2 gap-5">

                    <div>

                      <label className="block text-sm text-slate-400 mb-2">
                        Username
                      </label>

                      <input
                        type="text"
                        name="username"
                        value={settings.username}
                        onChange={handleSettingsChange}
                        className={`w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500 ${
                          settings.theme === "light"
                            ? "bg-gray-50 border-gray-300 text-gray-900"
                            : "bg-slate-800 border-slate-700 text-white"
                        }`}
                      />

                    </div>


                    <div>

                      <label className="block text-sm text-slate-400 mb-2">
                        Email
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={settings.email}
                        onChange={handleSettingsChange}
                        className={`w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500 ${
                          settings.theme === "light"
                            ? "bg-gray-50 border-gray-300 text-gray-900"
                            : "bg-slate-800 border-slate-700 text-white"
                        }`}
                      />

                    </div>


                    <div>

                      <label className="block text-sm text-slate-400 mb-2">
                        Mobile
                      </label>

                      <input
                        type="text"
                        name="mobile"
                        value={settings.mobile}
                        onChange={handleSettingsChange}
                        className={`w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500 ${
                          settings.theme === "light"
                            ? "bg-gray-50 border-gray-300 text-gray-900"
                            : "bg-slate-800 border-slate-700 text-white"
                        }`}
                      />

                    </div>


                    <div>

                      <label className="block text-sm text-slate-400 mb-2">
                        City
                      </label>

                      <input
                        type="text"
                        name="city"
                        value={settings.city}
                        onChange={handleSettingsChange}
                        className={`w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500 ${
                          settings.theme === "light"
                            ? "bg-gray-50 border-gray-300 text-gray-900"
                            : "bg-slate-800 border-slate-700 text-white"
                        }`}
                      />

                    </div>


                    <div className="md:col-span-2">

                      <button
                        onClick={updateProfile}
                        disabled={savingProfile}
                        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 px-5 py-3 rounded-xl font-semibold transition"
                      >

                        <FaSave />

                        {savingProfile
                          ? "Saving..."
                          : "Save Profile"}

                      </button>

                    </div>

                  </div>

                </>

              )}

            </div>

          )}


          {/* =================================================
              NOTIFICATIONS
          ================================================= */}

          {activeTab === "notifications" && (

            <div
              className={`border rounded-2xl shadow-xl p-5 md:p-7 ${
                settings.theme === "light"
                  ? "bg-white border-gray-200"
                  : "bg-slate-900/80 border-white/10"
              }`}
            >

              <div className="flex items-center gap-3 mb-6">

                <div className="w-11 h-11 rounded-xl bg-purple-500/10 flex items-center justify-center">
                  <FaBell className="text-purple-400" />
                </div>

                <div>

                  <h2 className="text-xl font-bold">
                    Notifications
                  </h2>

                  <p className="text-sm text-slate-500">
                    Control your notifications.
                  </p>

                </div>

              </div>


              <div className="space-y-4">

                <div
                  className={`rounded-xl p-4 flex items-center justify-between ${
                    settings.theme === "light"
                      ? "bg-gray-100"
                      : "bg-slate-800"
                  }`}
                >

                  <div>

                    <h3 className="font-semibold">
                      Push Notifications
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      Receive notifications about your account.
                    </p>

                  </div>

                  <input
                    type="checkbox"
                    name="notifications"
                    checked={settings.notifications}
                    onChange={handleSettingsChange}
                    className="w-5 h-5 accent-indigo-600"
                  />

                </div>


                <div
                  className={`rounded-xl p-4 flex items-center justify-between ${
                    settings.theme === "light"
                      ? "bg-gray-100"
                      : "bg-slate-800"
                  }`}
                >

                  <div>

                    <h3 className="font-semibold">
                      Email Notifications
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      Receive important updates through email.
                    </p>

                  </div>

                  <input
                    type="checkbox"
                    name="emailNotifications"
                    checked={settings.emailNotifications}
                    onChange={handleSettingsChange}
                    className="w-5 h-5 accent-indigo-600"
                  />

                </div>

              </div>


              <button
                onClick={saveNotifications}
                className="mt-6 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-5 py-3 rounded-xl font-semibold transition"
              >

                <FaSave />

                Save Notifications

              </button>

            </div>

          )}


          {/* =================================================
              SECURITY
          ================================================= */}

          {activeTab === "security" && (

            <div
              className={`border rounded-2xl shadow-xl p-5 md:p-7 ${
                settings.theme === "light"
                  ? "bg-white border-gray-200"
                  : "bg-slate-900/80 border-white/10"
              }`}
            >

              <div className="flex items-center gap-3 mb-6">

                <div className="w-11 h-11 rounded-xl bg-red-500/10 flex items-center justify-center">
                  <FaLock className="text-red-400" />
                </div>

                <div>

                  <h2 className="text-xl font-bold">
                    Security
                  </h2>

                  <p className="text-sm text-slate-500">
                    Manage your account password.
                  </p>

                </div>

              </div>


              <div className="space-y-5">

                {/* CURRENT PASSWORD */}

                <div>

                  <label className="block text-sm text-slate-400 mb-2">
                    Current Password
                  </label>

                  <div className="relative">

                    <input
                      type={
                        showCurrent
                          ? "text"
                          : "password"
                      }
                      name="current"
                      value={password.current}
                      onChange={handlePasswordChange}
                      placeholder="Current password"
                      className={`w-full border rounded-xl px-4 py-3 pr-12 outline-none focus:border-indigo-500 ${
                        settings.theme === "light"
                          ? "bg-gray-50 border-gray-300 text-gray-900"
                          : "bg-slate-800 border-slate-700 text-white"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowCurrent(
                          !showCurrent
                        )
                      }
                      className="absolute right-4 top-3.5 text-slate-400 hover:text-white"
                    >

                      {showCurrent ? (
                        <FaEyeSlash />
                      ) : (
                        <FaEye />
                      )}

                    </button>

                  </div>

                </div>


                {/* NEW PASSWORD */}

                <div>

                  <label className="block text-sm text-slate-400 mb-2">
                    New Password
                  </label>

                  <div className="relative">

                    <input
                      type={
                        showNew
                          ? "text"
                          : "password"
                      }
                      name="newPassword"
                      value={password.newPassword}
                      onChange={handlePasswordChange}
                      placeholder="New password"
                      className={`w-full border rounded-xl px-4 py-3 pr-12 outline-none focus:border-indigo-500 ${
                        settings.theme === "light"
                          ? "bg-gray-50 border-gray-300 text-gray-900"
                          : "bg-slate-800 border-slate-700 text-white"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowNew(
                          !showNew
                        )
                      }
                      className="absolute right-4 top-3.5 text-slate-400 hover:text-white"
                    >

                      {showNew ? (
                        <FaEyeSlash />
                      ) : (
                        <FaEye />
                      )}

                    </button>

                  </div>

                </div>


                {/* CONFIRM PASSWORD */}

                <div>

                  <label className="block text-sm text-slate-400 mb-2">
                    Confirm Password
                  </label>

                  <div className="relative">

                    <input
                      type={
                        showConfirm
                          ? "text"
                          : "password"
                      }
                      name="confirm"
                      value={password.confirm}
                      onChange={handlePasswordChange}
                      placeholder="Confirm password"
                      className={`w-full border rounded-xl px-4 py-3 pr-12 outline-none focus:border-indigo-500 ${
                        settings.theme === "light"
                          ? "bg-gray-50 border-gray-300 text-gray-900"
                          : "bg-slate-800 border-slate-700 text-white"
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirm(
                          !showConfirm
                        )
                      }
                      className="absolute right-4 top-3.5 text-slate-400 hover:text-white"
                    >

                      {showConfirm ? (
                        <FaEyeSlash />
                      ) : (
                        <FaEye />
                      )}

                    </button>

                  </div>

                </div>

              </div>


              <button
                onClick={changePassword}
                disabled={changingPassword}
                className="mt-6 flex items-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 px-5 py-3 rounded-xl font-semibold transition"
              >

                <FaLock />

                {changingPassword
                  ? "Changing..."
                  : "Change Password"}

              </button>


              <div className="mt-5 bg-green-500/10 border border-green-500/20 rounded-xl p-4">

                <p className="text-sm text-green-400">
                  Your password is securely
                  processed by the backend.
                  It is never stored in browser
                  localStorage.
                </p>

              </div>

            </div>

          )}


          {/* =================================================
              APPEARANCE
          ================================================= */}

          {activeTab === "appearance" && (

            <div
              className={`border rounded-2xl shadow-xl p-5 md:p-7 ${
                settings.theme === "light"
                  ? "bg-white border-gray-200"
                  : "bg-slate-900/80 border-white/10"
              }`}
            >

              <div className="flex items-center gap-3 mb-6">

                <div className="w-11 h-11 rounded-xl bg-pink-500/10 flex items-center justify-center">
                  <FaPalette className="text-pink-400" />
                </div>

                <div>

                  <h2 className="text-xl font-bold">
                    Appearance
                  </h2>

                  <p className="text-sm text-slate-500">
                    Change your dashboard theme.
                  </p>

                </div>

              </div>


              <div className="grid md:grid-cols-2 gap-5">

                {/* DARK */}

                <button
                  onClick={() =>
                    applyTheme("dark")
                  }
                  className={`p-6 rounded-2xl border text-left transition ${
                    settings.theme === "dark"
                      ? "border-indigo-500 bg-indigo-500/10"
                      : "border-slate-700 bg-slate-800"
                  }`}
                >

                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-slate-700 flex items-center justify-center">
                      <FaMoon />
                    </div>

                    <div>

                      <h3 className="font-bold">
                        Dark Theme
                      </h3>

                      <p className="text-sm text-slate-500 mt-1">
                        Dark dashboard appearance
                      </p>

                    </div>

                  </div>

                </button>


                {/* LIGHT */}

                <button
                  onClick={() =>
                    applyTheme("light")
                  }
                  className={`p-6 rounded-2xl border text-left transition ${
                    settings.theme === "light"
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-gray-200 bg-gray-50"
                  }`}
                >

                  <div className="flex items-center gap-4">

                    <div className="w-12 h-12 rounded-xl bg-white shadow flex items-center justify-center">
                      <FaSun className="text-orange-500" />
                    </div>

                    <div>

                      <h3 className="font-bold text-gray-900">
                        Light Theme
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Light dashboard appearance
                      </p>

                    </div>

                  </div>

                </button>

              </div>


              <button
                onClick={() => {

                  localStorage.setItem(
                    "theme",
                    settings.theme
                  );

                  toast.success(
                    "Appearance saved"
                  );

                }}
                className="mt-6 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-5 py-3 rounded-xl font-semibold transition"
              >

                <FaSave />

                Save Appearance

              </button>

            </div>

          )}


          {/* =================================================
              LANGUAGE
          ================================================= */}

          {activeTab === "language" && (

            <div
              className={`border rounded-2xl shadow-xl p-5 md:p-7 ${
                settings.theme === "light"
                  ? "bg-white border-gray-200"
                  : "bg-slate-900/80 border-white/10"
              }`}
            >

              <div className="flex items-center gap-3 mb-6">

                <div className="w-11 h-11 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                  <FaGlobe className="text-cyan-400" />
                </div>

                <div>

                  <h2 className="text-xl font-bold">
                    Language
                  </h2>

                  <p className="text-sm text-slate-500">
                    Select your preferred dashboard language.
                  </p>

                </div>

              </div>


              <label className="block text-sm text-slate-400 mb-2">
                Application Language
              </label>


              <select
                value={settings.language}
                onChange={(e) =>
                  changeLanguage(
                    e.target.value
                  )
                }
                className={`w-full border rounded-xl px-4 py-3 outline-none focus:border-indigo-500 ${
                  settings.theme === "light"
                    ? "bg-gray-50 border-gray-300 text-gray-900"
                    : "bg-slate-800 border-slate-700 text-white"
                }`}
              >

                <option value="English">
                  English
                </option>

                <option value="Hindi">
                  Hindi
                </option>

                <option value="Odia">
                  Odia
                </option>

              </select>


              <button
                onClick={saveLanguage}
                className="mt-6 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 px-5 py-3 rounded-xl font-semibold transition"
              >

                <FaSave />

                Save Language

              </button>


              <div className="mt-5 bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-4">

                <p className="text-sm text-cyan-400">

                  Selected language:{" "}

                  <strong>
                    {settings.language}
                  </strong>

                </p>

              </div>

            </div>

          )}

        </div>

      )}

    </div>
  );
};

export default Settings;