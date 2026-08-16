import React from "react";

const Pricing = () => {
  return (
    <section
    id="pricing"
      className="w-full min-h-screen flex flex-col items-center justify-center
      bg-[url('https://tse2.mm.bing.net/th/id/OIP.kWs6FFAitCTvzcnq_SuGxQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3')]
      bg-cover bg-center bg-no-repeat
      text-white px-6"
    >
      <h2 className="text-4xl font-bold mb-4">Pricing</h2>

      <p className="max-w-2xl text-center text-gray-400 mb-12">
        Simple pricing. Powerful features.
      </p>

      <div className="flex flex-wrap justify-center gap-10 max-w-5xl">

        {/* BASIC */}
        <div className="relative bg-white/5 backdrop-blur-xl p-8 rounded-2xl w-72 border border-white/10 hover:border-emerald-500 transition">
          <h3 className="text-2xl font-semibold mb-2">Basic</h3>

          <p className="text-3xl font-bold mb-4">$0</p>

          <ul className="text-gray-300 space-y-2 mb-6">
            <li>✔ 5 Projects</li>
            <li>✔ Basic AI Models</li>
            <li>✔ Email Support</li>
          </ul>

          <button className="w-full bg-white/10 hover:bg-white/20 py-2 rounded-md transition">
            Get Started
          </button>
        </div>

        {/* PRO */}
        <div className="relative bg-gradient-to-br from-emerald-500/20 to-teal-500/10 backdrop-blur-xl p-8 rounded-2xl w-72 border border-emerald-500 shadow-emerald-500/20 shadow-xl scale-105">

          <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-black px-3 py-1 text-xs rounded-full font-bold">
            MOST POPULAR
          </span>

          <h3 className="text-2xl font-semibold mb-2">Pro</h3>

          <p className="text-3xl font-bold mb-4">$29</p>

          <ul className="text-gray-200 space-y-2 mb-6">
            <li>✔ Unlimited Projects</li>
            <li>✔ Advanced AI Models</li>
            <li>✔ Priority Support</li>
          </ul>

          <button className="w-full bg-emerald-500 hover:bg-emerald-600 py-2 rounded-md font-semibold transition">
            Upgrade Now
          </button>
        </div>

      </div>
    </section>
  );
};

export default Pricing;