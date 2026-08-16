import React, { useState } from "react";
import {
  FaChartBar,
  FaChartLine,
  FaUsers,
  FaBoxOpen,
  FaShoppingCart,
  FaDollarSign,
  FaArrowUp,
  FaArrowDown,
  FaDownload,
} from "react-icons/fa";

const Report = () => {
  const [period, setPeriod] = useState("This Year");

  /* =====================================================
     REPORT DATA
  ====================================================== */

  const reportData = {
    "This Year": {
      users: 2540,
      products: 850,
      orders: 1240,
      revenue: 48650,

      growth: {
        users: "12.5%",
        products: "8.2%",
        orders: "18.4%",
        revenue: "24.6%",
      },

      chart: [
        { month: "Jan", value: 40 },
        { month: "Feb", value: 55 },
        { month: "Mar", value: 45 },
        { month: "Apr", value: 70 },
        { month: "May", value: 60 },
        { month: "Jun", value: 80 },
        { month: "Jul", value: 65 },
        { month: "Aug", value: 90 },
        { month: "Sep", value: 72 },
        { month: "Oct", value: 85 },
        { month: "Nov", value: 75 },
        { month: "Dec", value: 95 },
      ],

      sales: 32450,
      monthlyOrders: 486,
      returns: 24,
      customers: 1280,

      salesGrowth: "15.8%",
      ordersGrowth: "11.4%",
      returnsGrowth: "3.2%",
      customersGrowth: "9.7%",
    },

    "Last Year": {
      users: 2180,
      products: 720,
      orders: 1045,
      revenue: 38900,

      growth: {
        users: "9.8%",
        products: "6.4%",
        orders: "14.2%",
        revenue: "19.8%",
      },

      chart: [
        { month: "Jan", value: 35 },
        { month: "Feb", value: 48 },
        { month: "Mar", value: 42 },
        { month: "Apr", value: 60 },
        { month: "May", value: 52 },
        { month: "Jun", value: 68 },
        { month: "Jul", value: 58 },
        { month: "Aug", value: 76 },
        { month: "Sep", value: 64 },
        { month: "Oct", value: 72 },
        { month: "Nov", value: 67 },
        { month: "Dec", value: 84 },
      ],

      sales: 28650,
      monthlyOrders: 421,
      returns: 31,
      customers: 1090,

      salesGrowth: "12.4%",
      ordersGrowth: "9.8%",
      returnsGrowth: "2.1%",
      customersGrowth: "7.5%",
    },

    "This Month": {
      users: 2650,
      products: 875,
      orders: 486,
      revenue: 32450,

      growth: {
        users: "5.6%",
        products: "4.8%",
        orders: "11.4%",
        revenue: "15.8%",
      },

      chart: [
        { month: "1", value: 35 },
        { month: "5", value: 48 },
        { month: "10", value: 42 },
        { month: "15", value: 65 },
        { month: "20", value: 58 },
        { month: "25", value: 78 },
        { month: "30", value: 92 },
      ],

      sales: 32450,
      monthlyOrders: 486,
      returns: 18,
      customers: 1280,

      salesGrowth: "15.8%",
      ordersGrowth: "11.4%",
      returnsGrowth: "3.2%",
      customersGrowth: "9.7%",
    },
  };

  const currentData = reportData[period];

  /* =====================================================
     DOWNLOAD REPORT
  ====================================================== */

  const downloadReport = () => {
    const rows = [
      ["REPORT", "Platform Performance Report"],
      ["PERIOD", period],
      [""],
      ["SUMMARY"],
      ["Total Users", currentData.users],
      ["Products", currentData.products],
      ["Total Orders", currentData.orders],
      ["Total Revenue", `₹${currentData.revenue}`],
      [""],
      ["GROWTH"],
      ["Users Growth", currentData.growth.users],
      ["Products Growth", currentData.growth.products],
      ["Orders Growth", currentData.growth.orders],
      ["Revenue Growth", currentData.growth.revenue],
      [""],
      ["MONTHLY REPORT"],
      ["Sales", `₹${currentData.sales}`],
      ["Orders", currentData.monthlyOrders],
      ["Returns", currentData.returns],
      ["Customers", currentData.customers],
      [""],
      ["SALES PERFORMANCE"],
      ["Electronics", "78%"],
      ["Accessories", "64%"],
      ["Furniture", "48%"],
    ];

    const csvContent = rows
      .map((row) =>
        row
          .map((item) => `"${String(item).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `Report-${period.replaceAll(" ", "-")}.csv`;

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  /* =====================================================
     FORMAT CURRENCY
  ====================================================== */

  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  return (
    <div className="min-h-screen bg-gray-800 text-white p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>
          <p className="text-indigo-400 text-sm uppercase tracking-widest font-semibold">
            Analytics
          </p>

          <h1 className="text-3xl font-bold mt-1">
            Reports
          </h1>

          <p className="text-slate-400 mt-1">
            View your platform performance and business reports.
          </p>
        </div>

        <button
          onClick={downloadReport}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 px-5 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-900/30 transition"
        >
          <FaDownload />

          Download Report
        </button>

      </div>


      {/* =====================================================
          SUMMARY CARDS
      ====================================================== */}

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        {/* USERS */}

        <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl p-5 shadow-xl shadow-indigo-900/30">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-indigo-200 text-sm">
                Total Users
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {currentData.users.toLocaleString("en-IN")}
              </h2>

              <p className="text-xs text-green-300 mt-2 flex items-center gap-1">
                <FaArrowUp />

                {currentData.growth.users} this month
              </p>

            </div>

            <div className="bg-white/10 p-3 rounded-xl">
              <FaUsers className="text-xl" />
            </div>

          </div>

        </div>


        {/* PRODUCTS */}

        <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-5 shadow-xl shadow-purple-900/30">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-purple-200 text-sm">
                Products
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {currentData.products.toLocaleString("en-IN")}
              </h2>

              <p className="text-xs text-green-300 mt-2 flex items-center gap-1">
                <FaArrowUp />

                {currentData.growth.products} this month
              </p>

            </div>

            <div className="bg-white/10 p-3 rounded-xl">
              <FaBoxOpen className="text-xl" />
            </div>

          </div>

        </div>


        {/* ORDERS */}

        <div className="bg-gradient-to-br from-cyan-600 to-blue-700 rounded-2xl p-5 shadow-xl shadow-cyan-900/30">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-cyan-100 text-sm">
                Total Orders
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {currentData.orders.toLocaleString("en-IN")}
              </h2>

              <p className="text-xs text-green-300 mt-2 flex items-center gap-1">
                <FaArrowUp />

                {currentData.growth.orders} this month
              </p>

            </div>

            <div className="bg-white/10 p-3 rounded-xl">
              <FaShoppingCart className="text-xl" />
            </div>

          </div>

        </div>


        {/* REVENUE */}

        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-5 shadow-xl shadow-emerald-900/30">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-emerald-100 text-sm">
                Total Revenue
              </p>

              <h2 className="text-2xl font-bold mt-2">
                {formatCurrency(currentData.revenue)}
              </h2>

              <p className="text-xs text-green-200 mt-2 flex items-center gap-1">
                <FaArrowUp />

                {currentData.growth.revenue} this month
              </p>

            </div>

            <div className="bg-white/10 p-3 rounded-xl">
              <FaDollarSign className="text-xl" />
            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          REVENUE REPORT
      ====================================================== */}

      <div className="grid lg:grid-cols-3 gap-6 mb-8">

        {/* REVENUE CHART */}

        <div className="lg:col-span-2 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

            <div>

              <h2 className="text-xl font-bold">
                Revenue Report
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                {period} revenue performance
              </p>

            </div>

            {/* WORKING DROPDOWN */}

            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white outline-none focus:border-indigo-500 cursor-pointer"
            >

              <option value="This Year">
                This Year
              </option>

              <option value="Last Year">
                Last Year
              </option>

              <option value="This Month">
                This Month
              </option>

            </select>

          </div>


          {/* BAR CHART */}

          <div className="h-72 flex items-end justify-between gap-3 px-2">

            {currentData.chart.map((item) => (

              <div
                key={item.month}
                className="flex-1 h-full flex flex-col justify-end items-center gap-2"
              >

                <div
                  className="w-full max-w-[35px] bg-gradient-to-t from-indigo-600 to-purple-500 rounded-t-lg hover:opacity-80 transition cursor-pointer"
                  style={{
                    height: `${item.value}%`,
                  }}
                  title={`${item.value}%`}
                ></div>

                <span className="text-xs text-slate-500">
                  {item.month}
                </span>

              </div>

            ))}

          </div>

        </div>


        {/* REPORT SUMMARY */}

        <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6">

          <h2 className="text-xl font-bold">
            Report Summary
          </h2>

          <p className="text-sm text-slate-500 mt-1 mb-6">
            {period} performance
          </p>


          <div className="space-y-4">

            {/* REVENUE */}

            <div className="bg-slate-800 rounded-xl p-4">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">

                    <FaDollarSign className="text-emerald-400" />

                  </div>

                  <div>

                    <p className="text-sm text-slate-400">
                      Revenue
                    </p>

                    <p className="font-bold">
                      {formatCurrency(currentData.revenue)}
                    </p>

                  </div>

                </div>

                <span className="text-green-400 text-sm">
                  +{currentData.growth.revenue}
                </span>

              </div>

            </div>


            {/* USERS */}

            <div className="bg-slate-800 rounded-xl p-4">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">

                    <FaUsers className="text-indigo-400" />

                  </div>

                  <div>

                    <p className="text-sm text-slate-400">
                      Users
                    </p>

                    <p className="font-bold">
                      {currentData.users.toLocaleString("en-IN")}
                    </p>

                  </div>

                </div>

                <span className="text-green-400 text-sm">
                  +{currentData.growth.users}
                </span>

              </div>

            </div>


            {/* ORDERS */}

            <div className="bg-slate-800 rounded-xl p-4">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">

                    <FaShoppingCart className="text-cyan-400" />

                  </div>

                  <div>

                    <p className="text-sm text-slate-400">
                      Orders
                    </p>

                    <p className="font-bold">
                      {currentData.orders.toLocaleString("en-IN")}
                    </p>

                  </div>

                </div>

                <span className="text-green-400 text-sm">
                  +{currentData.growth.orders}
                </span>

              </div>

            </div>


            {/* PRODUCTS */}

            <div className="bg-slate-800 rounded-xl p-4">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">

                    <FaBoxOpen className="text-purple-400" />

                  </div>

                  <div>

                    <p className="text-sm text-slate-400">
                      Products
                    </p>

                    <p className="font-bold">
                      {currentData.products.toLocaleString("en-IN")}
                    </p>

                  </div>

                </div>

                <span className="text-green-400 text-sm">
                  +{currentData.growth.products}
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          SALES PERFORMANCE
      ====================================================== */}

      <div className="grid lg:grid-cols-2 gap-6">

        {/* SALES OVERVIEW */}

        <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <div className="w-11 h-11 rounded-xl bg-indigo-500/10 flex items-center justify-center">

              <FaChartLine className="text-indigo-400 text-lg" />

            </div>

            <div>

              <h2 className="text-xl font-bold">
                Sales Performance
              </h2>

              <p className="text-sm text-slate-500">
                Overall sales statistics
              </p>

            </div>

          </div>


          <div className="space-y-5">

            {/* ELECTRONICS */}

            <div>

              <div className="flex justify-between mb-2">

                <span className="text-sm text-slate-400">
                  Electronics
                </span>

                <span className="text-sm font-semibold">
                  78%
                </span>

              </div>

              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">

                <div className="h-full w-[78%] bg-indigo-500 rounded-full"></div>

              </div>

            </div>


            {/* ACCESSORIES */}

            <div>

              <div className="flex justify-between mb-2">

                <span className="text-sm text-slate-400">
                  Accessories
                </span>

                <span className="text-sm font-semibold">
                  64%
                </span>

              </div>

              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">

                <div className="h-full w-[64%] bg-purple-500 rounded-full"></div>

              </div>

            </div>


            {/* FURNITURE */}

            <div>

              <div className="flex justify-between mb-2">

                <span className="text-sm text-slate-400">
                  Furniture
                </span>

                <span className="text-sm font-semibold">
                  48%
                </span>

              </div>

              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">

                <div className="h-full w-[48%] bg-cyan-500 rounded-full"></div>

              </div>

            </div>

          </div>

        </div>


        {/* MONTHLY REPORT */}

        <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6">

          <div className="flex items-center gap-3 mb-6">

            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 flex items-center justify-center">

              <FaChartBar className="text-emerald-400 text-lg" />

            </div>

            <div>

              <h2 className="text-xl font-bold">
                Monthly Report
              </h2>

              <p className="text-sm text-slate-500">
                {period} overview
              </p>

            </div>

          </div>


          <div className="grid grid-cols-2 gap-4">

            {/* SALES */}

            <div className="bg-slate-800 rounded-xl p-4">

              <p className="text-sm text-slate-500">
                Sales
              </p>

              <h3 className="text-2xl font-bold mt-1">
                {formatCurrency(currentData.sales)}
              </h3>

              <p className="text-xs text-green-400 mt-2 flex items-center gap-1">

                <FaArrowUp />

                {currentData.salesGrowth}

              </p>

            </div>


            {/* ORDERS */}

            <div className="bg-slate-800 rounded-xl p-4">

              <p className="text-sm text-slate-500">
                Orders
              </p>

              <h3 className="text-2xl font-bold mt-1">
                {currentData.monthlyOrders}
              </h3>

              <p className="text-xs text-green-400 mt-2 flex items-center gap-1">

                <FaArrowUp />

                {currentData.ordersGrowth}

              </p>

            </div>


            {/* RETURNS */}

            <div className="bg-slate-800 rounded-xl p-4">

              <p className="text-sm text-slate-500">
                Returns
              </p>

              <h3 className="text-2xl font-bold mt-1">
                {currentData.returns}
              </h3>

              <p className="text-xs text-red-400 mt-2 flex items-center gap-1">

                <FaArrowDown />

                {currentData.returnsGrowth}

              </p>

            </div>


            {/* CUSTOMERS */}

            <div className="bg-slate-800 rounded-xl p-4">

              <p className="text-sm text-slate-500">
                Customers
              </p>

              <h3 className="text-2xl font-bold mt-1">
                {currentData.customers.toLocaleString("en-IN")}
              </h3>

              <p className="text-xs text-green-400 mt-2 flex items-center gap-1">

                <FaArrowUp />

                {currentData.customersGrowth}

              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Report;