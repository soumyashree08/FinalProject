import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import About from "./About";
import Pricing from "../Dashboard/Pricing";
import Contact from "./Contact";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="m-0 w-full overflow-x-hidden p-0">

      {/* =====================================================
          HERO SECTION
      ====================================================== */}
      <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">

        <Navbar />

        {/* =====================================================
            BACKGROUND VIDEO FROM PUBLIC FOLDER
        ====================================================== */}
        <div className="absolute inset-0 -z-10 overflow-hidden bg-black">

  <video
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
    className="absolute inset-0 h-full w-full object-cover"
  >
    <source src="/background.mp4" type="video/mp4" />
  </video>

  <div className="pointer-events-none absolute inset-0 bg-black/50"></div>

  <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-indigo-950/30 via-purple-950/20 to-black/80"></div>

</div>


        {/* =====================================================
            HERO CONTENT
        ====================================================== */}
        <div
          className="
            relative
            z-10
            mx-auto
            max-w-5xl
            px-6
            text-center
            text-white
            animate-slideDown
          "
        >

          {/* SMALL TITLE */}
          <p
            className="
              mb-5
              text-sm
              font-semibold
              uppercase
              tracking-[0.3em]
              text-indigo-300
            "
          >
            Smart Management Platform
          </p>


          {/* MAIN HEADING */}
          <h1
            className="
              text-5xl
              font-bold
              leading-tight
              md:text-6xl
              lg:text-7xl
            "
          >
            Manage Everything
            <br />

            <span
              className="
                bg-gradient-to-r
                from-indigo-400
                via-purple-400
                to-pink-400
                bg-clip-text
                text-transparent
              "
            >
              In One Powerful Dashboard
            </span>
          </h1>


          {/* DESCRIPTION */}
          <p
            className="
              mx-auto
              mt-6
              max-w-2xl
              text-lg
              leading-relaxed
              text-slate-300
              md:text-xl
            "
          >
            Manage your users, products, reports and account settings
            from one modern and powerful dashboard.
          </p>


          {/* =====================================================
              BUTTONS
          ====================================================== */}
          <div
            className="
              mt-9
              flex
              flex-col
              justify-center
              gap-4
              sm:flex-row
            "
          >

            {/* GET STARTED */}
            <button
              onClick={() => navigate("/login")}
              className="
                rounded-xl
                bg-gradient-to-r
                from-indigo-600
                to-purple-600
                px-8
                py-3.5
                font-semibold
                text-white
                shadow-lg
                shadow-indigo-600/30
                transition
                duration-300
                hover:-translate-y-1
                hover:from-indigo-500
                hover:to-purple-500
              "
            >
              Get Started
            </button>


            {/* EXPLORE PLATFORM */}
            <button
              onClick={() =>
                document
                  .getElementById("about")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  })
              }
              className="
                rounded-xl
                border
                border-white/30
                bg-white/10
                px-8
                py-3.5
                font-semibold
                text-white
                backdrop-blur-md
                transition
                duration-300
                hover:-translate-y-1
                hover:bg-white/20
              "
            >
              Explore Platform
            </button>

          </div>


          {/* =====================================================
              FEATURES
          ====================================================== */}
          <div
            className="
              mt-10
              flex
              flex-wrap
              justify-center
              gap-x-7
              gap-y-3
              text-sm
              text-slate-300
            "
          >

            <span>
              <span className="text-emerald-400">✓</span>{" "}
              User Management
            </span>

            <span>
              <span className="text-emerald-400">✓</span>{" "}
              Product Management
            </span>

            <span>
              <span className="text-emerald-400">✓</span>{" "}
              Reports
            </span>

            <span>
              <span className="text-emerald-400">✓</span>{" "}
              Secure Settings
            </span>

          </div>

        </div>

      </section>


      {/* =====================================================
          ABOUT
      ====================================================== */}
      <About />


      {/* =====================================================
          PRICING
      ====================================================== */}
      <Pricing />


      {/* =====================================================
          CONTACT
      ====================================================== */}
      <Contact />


      {/* =====================================================
          ANIMATION
      ====================================================== */}
      <style>
        {`
          @keyframes slideDown {

            0% {
              opacity: 0;
              transform: translateY(-40px);
            }

            100% {
              opacity: 1;
              transform: translateY(0);
            }

          }

          .animate-slideDown {
            animation: slideDown 1s ease-out forwards;
          }
        `}
      </style>

    </div>
  );
};

export default Home;