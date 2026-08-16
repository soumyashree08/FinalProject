import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="relative flex h-screen w-full items-center overflow-hidden bg-cover bg-center bg-no-repeat px-6 text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=85')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-slate-950/90"></div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/80 via-slate-950/80 to-emerald-950/80"></div>

      {/* Background Glow */}
      <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-purple-600/20 blur-[120px]"></div>

      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-emerald-500/20 blur-[120px]"></div>

      <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[100px]"></div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl">

        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 backdrop-blur-xl">

            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400"></span>

            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">
              About Our Platform
            </span>

          </div>

          <h2 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">

            Turn Your Ideas Into

            <span className="block bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Intelligent Reality
            </span>

          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-gray-300 sm:text-base">
            Our platform makes AI development simple, powerful, and accessible.
            Create intelligent applications without dealing with complicated
            development processes.
          </p>

        </div>

        {/* Stats */}
        <div className="mx-auto mt-7 grid max-w-3xl grid-cols-3 gap-3">

          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center backdrop-blur-xl">
            <h3 className="text-xl font-bold text-emerald-400">
              AI
            </h3>
            <p className="text-xs text-gray-400">
              Powered
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center backdrop-blur-xl">
            <h3 className="text-xl font-bold text-cyan-400">
              Fast
            </h3>
            <p className="text-xs text-gray-400">
              Development
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-center backdrop-blur-xl">
            <h3 className="text-xl font-bold text-purple-400">
              Easy
            </h3>
            <p className="text-xs text-gray-400">
              To Use
            </p>
          </div>

        </div>

        {/* Cards */}
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">

          {/* Card 1 */}
          <div className="group rounded-2xl border border-white/10 bg-white/[0.07] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-emerald-400/50 hover:bg-white/[0.12]">

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-2xl transition group-hover:scale-110 group-hover:bg-emerald-400 group-hover:text-black">
              🤖
            </div>

            <h3 className="text-xl font-bold">
              AI Powered
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Harness modern AI technology to transform your ideas into
              powerful applications.
            </p>

            <div className="mt-4 text-sm font-medium text-emerald-400">
              Explore AI →
            </div>

          </div>

          {/* Card 2 */}
          <div className="group rounded-2xl border border-white/10 bg-white/[0.07] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-purple-400/50 hover:bg-white/[0.12]">

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-400/10 text-2xl transition group-hover:scale-110 group-hover:bg-purple-500">
              ⚡
            </div>

            <h3 className="text-xl font-bold">
              Fast & Simple
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Build and experiment quickly with an intuitive and
              easy-to-use interface.
            </p>

            <div className="mt-4 text-sm font-medium text-purple-400">
              Build Faster →
            </div>

          </div>

          {/* Card 3 */}
          <div className="group rounded-2xl border border-white/10 bg-white/[0.07] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/50 hover:bg-white/[0.12]">

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-400/10 text-2xl transition group-hover:scale-110 group-hover:bg-blue-500">
              🚀
            </div>

            <h3 className="text-xl font-bold">
              Built for Everyone
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Whether you're a beginner or developer, everyone can build
              powerful AI applications.
            </p>

            <div className="mt-4 text-sm font-medium text-blue-400">
              Start Creating →
            </div>

          </div>

        </div>

        {/* Bottom Message */}
        <div className="mt-7 flex justify-center">

          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 backdrop-blur-xl">

            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400"></span>

            <span className="text-xs text-gray-300 sm:text-sm">
              Turning ideas into intelligent experiences
            </span>

            <span className="text-emerald-400">
              ✦
            </span>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;