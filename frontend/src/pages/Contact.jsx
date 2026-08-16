import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative flex h-screen w-full items-center overflow-hidden bg-cover bg-center bg-no-repeat px-6 text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=2000&q=85')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-slate-950/85"></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-slate-900/80 to-emerald-950/80"></div>

      {/* Glow Effects */}
      <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-emerald-500/20 blur-[120px]"></div>

      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]"></div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div>

          {/* Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 backdrop-blur-xl">

            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"></span>

            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">
              Get In Touch
            </span>

          </div>

          {/* Heading */}
          <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">

            Let's Build Something

            <span className="block bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Amazing Together.
            </span>

          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-gray-300 sm:text-lg">
            Have a question, idea, or project in mind? Send us a message.
            We'd love to hear from you and help turn your ideas into reality.
          </p>

          {/* Contact Details */}
          <div className="mt-7 space-y-4">

            {/* Email */}
            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-lg backdrop-blur-xl">
                ✉️
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Email
                </p>

                <p className="text-sm font-medium sm:text-base">
                  contact@example.com
                </p>
              </div>

            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-lg backdrop-blur-xl">
                📞
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Phone
                </p>

                <p className="text-sm font-medium sm:text-base">
                  +91 98765 43210
                </p>
              </div>

            </div>

            {/* Location */}
            <div className="flex items-center gap-4">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-lg backdrop-blur-xl">
                📍
              </div>

              <div>
                <p className="text-xs text-gray-400">
                  Location
                </p>

                <p className="text-sm font-medium sm:text-base">
                  Bhubaneswar, India
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE - FORM */}
        <div className="rounded-3xl border border-white/20 bg-white/[0.08] p-6 shadow-2xl backdrop-blur-2xl sm:p-8">

          <h3 className="text-2xl font-bold sm:text-3xl">
            Send Us a Message
          </h3>

          <p className="mt-2 mb-5 text-sm text-gray-300">
            Fill out the form and we'll get back to you soon.
          </p>

          <form className="space-y-3.5">

            {/* Name */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-200">
                Your Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-200">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-200">
                Subject
              </label>

              <input
                type="text"
                placeholder="What is this about?"
                className="w-full rounded-xl border border-white/15 bg-black/30 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
              />
            </div>

            {/* Message */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-200">
                Message
              </label>

              <textarea
                rows="3"
                placeholder="Write your message..."
                className="w-full resize-none rounded-xl border border-white/15 bg-black/30 px-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
              ></textarea>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-500 py-3 font-semibold text-white shadow-lg shadow-emerald-500/20 transition duration-300 hover:-translate-y-1 hover:bg-emerald-400 hover:shadow-emerald-400/30"
            >
              Send Message →
            </button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;