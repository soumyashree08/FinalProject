import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useLocation } from "react-router-dom";

const VerifyOTP = () => {
  const [otp, setOtp] = useState("");
  const [seconds, setSeconds] = useState(60);
  const [disabled, setDisabled] = useState(true);

  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const verifyOTP = async () => {
    if (!email) {
      toast.error("Email not found. Please register again.");
      return;
    }

    if (!otp) {
      toast.warning("Please enter OTP");
      return;
    }

    if (otp.length !== 6) {
      toast.warning("OTP must be 6 digits");
      return;
    }

    try {
      await axios.post(
        "http://localhost:8085/public/verify-otp",
        {
          email: email,
          otp: String(otp),
        }
      );

      toast.success("Registration completed successfully 🎉");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (error) {
      console.log("VERIFY OTP ERROR:", error.response?.data);

      toast.error(
        error.response?.data?.message || "Invalid OTP"
      );
    }
  };

  const resendOTP = async () => {
    if (!email) {
      toast.error("Email not found. Please register again.");
      return;
    }

    try {
      await axios.post(
        "http://localhost:8085/public/resend-otp",
        {
          email: email,
        }
      );

      toast.success("OTP sent again successfully 📩");

      setSeconds(60);
      setDisabled(true);
    } catch (error) {
      console.log("RESEND OTP ERROR:", error.response?.data);

      toast.error(
        error.response?.data?.message || "Failed to resend OTP"
      );
    }
  };

  useEffect(() => {
    let timer;

    if (disabled && seconds > 0) {
      timer = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }

    if (seconds === 0) {
      setDisabled(false);
    }

    return () => clearInterval(timer);
  }, [seconds, disabled]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-blue-200 px-5">

      <div className="w-full max-w-md">

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-center">

            <div
              className="
                mx-auto
                w-20
                h-20
                bg-white
                rounded-full
                flex
                items-center
                justify-center
                shadow-lg
              "
            >

              <div
                className="
                  w-14
                  h-14
                  rounded-full
                  bg-blue-100
                  flex
                  items-center
                  justify-center
                "
              >

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8 text-blue-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>

              </div>

            </div>

            <h1
              className="
                mt-5
                text-3xl
                font-bold
                text-white
              "
            >
              Verify OTP
            </h1>

            <p
              className="
                mt-2
                text-blue-100
                text-sm
              "
            >
              Enter the 6-digit verification code sent to your email
            </p>

          </div>

          {/* Form */}
          <div className="p-8">

            <label
              className="
                block
                text-gray-700
                font-semibold
                mb-3
              "
            >
              Enter Verification Code
            </label>

            <input
              type="text"
              placeholder="• • • • • •"
              value={otp}
              onChange={(e) => {
                const value = e.target.value
                  .replace(/\D/g, "")
                  .slice(0, 6);

                setOtp(value);
              }}
              maxLength={6}
              className="
                w-full
                py-4
                px-5
                rounded-2xl
                border-2
                border-gray-200
                bg-gray-50
                text-center
                text-2xl
                font-bold
                tracking-[12px]
                outline-none
                transition
                focus:border-blue-600
                focus:bg-white
                focus:ring-4
                focus:ring-blue-100
              "
            />

            <button
              onClick={verifyOTP}
              className="
                mt-6
                w-full
                py-4
                rounded-2xl
                bg-blue-600
                hover:bg-blue-700
                text-white
                font-bold
                text-lg
                shadow-lg
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >
              Verify OTP
            </button>

            {/* Resend Section */}
            <div
              className="
                mt-8
                pt-6
                border-t
                text-center
              "
            >

              <p
                className="
                  text-gray-500
                  text-sm
                "
              >
                Didn't receive the OTP?
              </p>

              <button
                type="button"
                disabled={disabled}
                onClick={resendOTP}
                className={`
                  mt-3
                  font-semibold
                  transition
                  ${
                    disabled
                      ? "text-gray-400 cursor-not-allowed"
                      : "text-blue-600 hover:text-blue-800 hover:underline"
                  }
                `}
              >
                {disabled
                  ? `Resend OTP in ${seconds}s`
                  : "Resend OTP"}
              </button>

            </div>

            {/* Security Message */}
            <div
              className="
                mt-6
                flex
                items-center
                justify-center
                gap-2
                text-sm
                text-gray-500
              "
            >

              <span
                className="
                  w-2
                  h-2
                  rounded-full
                  bg-green-500
                "
              ></span>

              Secure email verification

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default VerifyOTP;