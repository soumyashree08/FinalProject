import React, { useState } from "react";
import {
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaBoxOpen,
  FaTags,
  FaWarehouse,
  FaDollarSign,
  FaTimes,
  FaSave,
} from "react-icons/fa";

const Product = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Laptop",
      category: "Electronics",
      price: 65000,
      stock: 24,
      status: "In Stock",
    },
    {
      id: 2,
      name: "Wireless Headphones",
      category: "Electronics",
      price: 3500,
      stock: 8,
      status: "Low Stock",
    },
    {
      id: 3,
      name: "Smart Watch",
      category: "Accessories",
      price: 5500,
      stock: 0,
      status: "Out of Stock",
    },
    {
      id: 4,
      name: "Office Chair",
      category: "Furniture",
      price: 8500,
      stock: 15,
      status: "In Stock",
    },
    {
      id: 5,
      name: "Mechanical Keyboard",
      category: "Accessories",
      price: 4200,
      stock: 32,
      status: "In Stock",
    },
  ]);

  const categories = [
    "All",
    "Electronics",
    "Accessories",
    "Furniture",
  ];

  /* =====================================================
      FORM STATE
  ====================================================== */

  const [showForm, setShowForm] = useState(false);

  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "Electronics",
    price: "",
    stock: "",
  });

  /* =====================================================
      SEARCH + FILTER
  ====================================================== */

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  /* =====================================================
      HANDLE INPUT
  ====================================================== */

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* =====================================================
      OPEN ADD FORM
  ====================================================== */

  const openAddForm = () => {
    setEditId(null);

    setFormData({
      name: "",
      category: "Electronics",
      price: "",
      stock: "",
    });

    setShowForm(true);
  };

  /* =====================================================
      OPEN EDIT FORM
  ====================================================== */

  const openEditForm = (product) => {
    setEditId(product.id);

    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      stock: product.stock,
    });

    setShowForm(true);
  };

  /* =====================================================
      CLOSE FORM
  ====================================================== */

  const closeForm = () => {
    setShowForm(false);
    setEditId(null);

    setFormData({
      name: "",
      category: "Electronics",
      price: "",
      stock: "",
    });
  };

  /* =====================================================
      GET STATUS
  ====================================================== */

  const getStatus = (stock) => {
    const stockNumber = Number(stock);

    if (stockNumber === 0) {
      return "Out of Stock";
    }

    if (stockNumber <= 10) {
      return "Low Stock";
    }

    return "In Stock";
  };

  /* =====================================================
      CREATE + UPDATE
  ====================================================== */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert("Please enter product name");
      return;
    }

    if (!formData.price || Number(formData.price) < 0) {
      alert("Please enter a valid price");
      return;
    }

    if (formData.stock === "" || Number(formData.stock) < 0) {
      alert("Please enter valid stock");
      return;
    }

    const status = getStatus(formData.stock);

    /* ================= UPDATE ================= */

    if (editId !== null) {
      setProducts(
        products.map((product) =>
          product.id === editId
            ? {
                ...product,
                name: formData.name,
                category: formData.category,
                price: Number(formData.price),
                stock: Number(formData.stock),
                status: status,
              }
            : product
        )
      );

      closeForm();
      return;
    }

    /* ================= CREATE ================= */

    const newProduct = {
      id:
        products.length > 0
          ? Math.max(...products.map((product) => product.id)) + 1
          : 1,

      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      stock: Number(formData.stock),
      status: status,
    };

    setProducts([...products, newProduct]);

    closeForm();
  };

  /* =====================================================
      DELETE
  ====================================================== */

  const deleteProduct = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmDelete) {
      setProducts(
        products.filter((product) => product.id !== id)
      );
    }
  };

  /* =====================================================
      RETURN
  ====================================================== */

  return (
    <div className="min-h-screen bg-gray-800 text-white p-8">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>
          <p className="text-indigo-400 text-sm uppercase tracking-widest font-semibold">
            Management
          </p>

          <h1 className="text-3xl font-bold mt-1">
            Products
          </h1>

          <p className="text-slate-400 mt-1">
            Manage your products, inventory and pricing.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 px-5 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-900/30 transition"
        >
          <FaPlus />
          Add Product
        </button>

      </div>


      {/* =====================================================
          ADD / EDIT PRODUCT FORM
      ====================================================== */}

      {showForm && (
        <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-8 shadow-xl">

          <div className="flex items-center justify-between mb-6">

            <div>
              <h2 className="text-xl font-bold">
                {editId !== null
                  ? "Edit Product"
                  : "Add New Product"}
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                {editId !== null
                  ? "Update product information."
                  : "Enter the product details below."}
              </p>
            </div>

            <button
              onClick={closeForm}
              className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-red-500 flex items-center justify-center transition"
            >
              <FaTimes />
            </button>

          </div>


          <form onSubmit={handleSubmit}>

            <div className="grid md:grid-cols-2 gap-5">

              {/* NAME */}

              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Product Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition"
                />
              </div>


              {/* CATEGORY */}

              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500"
                >
                  <option value="Electronics">
                    Electronics
                  </option>

                  <option value="Accessories">
                    Accessories
                  </option>

                  <option value="Furniture">
                    Furniture
                  </option>
                </select>
              </div>


              {/* PRICE */}

              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Price
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="Enter price"
                  min="0"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition"
                />
              </div>


              {/* STOCK */}

              <div>
                <label className="block text-sm text-slate-400 mb-2">
                  Stock
                </label>

                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="Enter stock"
                  min="0"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500 transition"
                />
              </div>

            </div>


            {/* BUTTONS */}

            <div className="flex gap-3 mt-6">

              <button
                type="submit"
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-3 rounded-xl font-semibold hover:opacity-90 transition"
              >
                <FaSave />

                {editId !== null
                  ? "Update Product"
                  : "Save Product"}
              </button>

              <button
                type="button"
                onClick={closeForm}
                className="px-5 py-3 bg-slate-800 rounded-xl text-slate-300 hover:bg-slate-700 transition"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>
      )}


      {/* =====================================================
          STATISTICS
      ====================================================== */}

      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        {/* TOTAL PRODUCTS */}

        <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-2xl p-5 shadow-xl shadow-indigo-900/30">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-indigo-200 text-sm">
                Total Products
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {products.length}
              </h2>
            </div>

            <div className="bg-white/10 p-3 rounded-xl">
              <FaBoxOpen className="text-xl" />
            </div>

          </div>

        </div>


        {/* CATEGORIES */}

        <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl p-5 shadow-xl shadow-purple-900/30">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-purple-200 text-sm">
                Categories
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {categories.length - 1}
              </h2>
            </div>

            <div className="bg-white/10 p-3 rounded-xl">
              <FaTags className="text-xl" />
            </div>

          </div>

        </div>


        {/* STOCK */}

        <div className="bg-gradient-to-br from-cyan-600 to-blue-700 rounded-2xl p-5 shadow-xl shadow-cyan-900/30">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-cyan-100 text-sm">
                Total Stock
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {products.reduce(
                  (total, product) =>
                    total + product.stock,
                  0
                )}
              </h2>
            </div>

            <div className="bg-white/10 p-3 rounded-xl">
              <FaWarehouse className="text-xl" />
            </div>

          </div>

        </div>


        {/* VALUE */}

        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-5 shadow-xl shadow-emerald-900/30">

          <div className="flex items-center justify-between">

            <div>
              <p className="text-emerald-100 text-sm">
                Inventory Value
              </p>

              <h2 className="text-2xl font-bold mt-2">
                ₹
                {products
                  .reduce(
                    (total, product) =>
                      total +
                      product.price *
                        product.stock,
                    0
                  )
                  .toLocaleString("en-IN")}
              </h2>
            </div>

            <div className="bg-white/10 p-3 rounded-xl">
              <FaDollarSign className="text-xl" />
            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          SEARCH + FILTER
      ====================================================== */}

      <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 mb-6 shadow-xl">

        <div className="flex flex-col md:flex-row gap-4">

          {/* SEARCH */}

          <div className="relative flex-1">

            <FaSearch className="absolute left-4 top-3.5 text-slate-500" />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full bg-slate-800 border border-slate-700 rounded-xl py-3 pl-11 pr-4 text-white placeholder-slate-500 outline-none focus:border-indigo-500 transition"
            />

          </div>


          {/* CATEGORY */}

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            className="bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-indigo-500"
          >

            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}

          </select>

        </div>

      </div>


      {/* =====================================================
          PRODUCT TABLE
      ====================================================== */}

      <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl overflow-hidden">

        <div className="px-6 py-5 border-b border-white/10">

          <h2 className="text-xl font-bold">
            Product List
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            {filteredProducts.length} products found
          </p>

        </div>


        {/* DESKTOP TABLE */}

        <div className="hidden md:block overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-800">

              <tr>

                <th className="text-left px-6 py-4 text-sm text-slate-400 font-semibold">
                  Product
                </th>

                <th className="text-left px-6 py-4 text-sm text-slate-400 font-semibold">
                  Category
                </th>

                <th className="text-left px-6 py-4 text-sm text-slate-400 font-semibold">
                  Price
                </th>

                <th className="text-left px-6 py-4 text-sm text-slate-400 font-semibold">
                  Stock
                </th>

                <th className="text-left px-6 py-4 text-sm text-slate-400 font-semibold">
                  Status
                </th>

                <th className="text-right px-6 py-4 text-sm text-slate-400 font-semibold">
                  Actions
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredProducts.map((product) => (

                <tr
                  key={product.id}
                  className="border-t border-white/5 hover:bg-slate-800/60 transition"
                >

                  {/* PRODUCT */}

                  <td className="px-6 py-4">

                    <div className="flex items-center gap-3">

                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">

                        <FaBoxOpen />

                      </div>

                      <div>

                        <p className="font-semibold text-white">
                          {product.name}
                        </p>

                        <p className="text-xs text-slate-500">
                          ID: #{product.id}
                        </p>

                      </div>

                    </div>

                  </td>


                  {/* CATEGORY */}

                  <td className="px-6 py-4">

                    <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm">
                      {product.category}
                    </span>

                  </td>


                  {/* PRICE */}

                  <td className="px-6 py-4 font-semibold">
                    ₹
                    {product.price.toLocaleString(
                      "en-IN"
                    )}
                  </td>


                  {/* STOCK */}

                  <td className="px-6 py-4 text-slate-300">
                    {product.stock}
                  </td>


                  {/* STATUS */}

                  <td className="px-6 py-4">

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        product.status === "In Stock"
                          ? "bg-green-500/10 text-green-400"
                          : product.status ===
                            "Low Stock"
                          ? "bg-yellow-500/10 text-yellow-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {product.status}
                    </span>

                  </td>


                  {/* ACTIONS */}

                  <td className="px-6 py-4">

                    <div className="flex justify-end gap-2">

                      {/* EDIT */}

                      <button
                        onClick={() =>
                          openEditForm(product)
                        }
                        className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500 hover:text-white transition flex items-center justify-center"
                        title="Edit"
                      >
                        <FaEdit />
                      </button>


                      {/* DELETE */}

                      <button
                        onClick={() =>
                          deleteProduct(product.id)
                        }
                        className="w-9 h-9 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition flex items-center justify-center"
                        title="Delete"
                      >
                        <FaTrash />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>


        {/* =====================================================
            MOBILE CARDS
        ====================================================== */}

        <div className="md:hidden divide-y divide-white/5">

          {filteredProducts.map((product) => (

            <div
              key={product.id}
              className="p-5 hover:bg-slate-800/50 transition"
            >

              <div className="flex items-start justify-between">

                <div className="flex items-center gap-3">

                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">

                    <FaBoxOpen />

                  </div>

                  <div>

                    <h3 className="font-semibold">
                      {product.name}
                    </h3>

                    <p className="text-xs text-slate-500">
                      {product.category}
                    </p>

                  </div>

                </div>


                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    product.status === "In Stock"
                      ? "bg-green-500/10 text-green-400"
                      : product.status ===
                        "Low Stock"
                      ? "bg-yellow-500/10 text-yellow-400"
                      : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {product.status}
                </span>

              </div>


              <div className="grid grid-cols-2 gap-4 mt-4">

                <div>

                  <p className="text-xs text-slate-500">
                    Price
                  </p>

                  <p className="font-semibold mt-1">
                    ₹
                    {product.price.toLocaleString(
                      "en-IN"
                    )}
                  </p>

                </div>


                <div>

                  <p className="text-xs text-slate-500">
                    Stock
                  </p>

                  <p className="font-semibold mt-1">
                    {product.stock}
                  </p>

                </div>

              </div>


              <div className="flex gap-2 mt-4">

                <button
                  onClick={() =>
                    openEditForm(product)
                  }
                  className="flex-1 bg-indigo-500/10 text-indigo-400 py-2 rounded-lg hover:bg-indigo-500 hover:text-white transition flex items-center justify-center gap-2"
                >
                  <FaEdit />
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteProduct(product.id)
                  }
                  className="flex-1 bg-red-500/10 text-red-400 py-2 rounded-lg hover:bg-red-500 hover:text-white transition flex items-center justify-center gap-2"
                >
                  <FaTrash />
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>


        {/* EMPTY STATE */}

        {filteredProducts.length === 0 && (

          <div className="text-center py-16">

            <FaBoxOpen className="text-5xl text-slate-700 mx-auto mb-4" />

            <h3 className="text-xl font-semibold text-slate-300">
              No Products Found
            </h3>

            <p className="text-slate-500 mt-1">
              Try changing your search or category filter.
            </p>

          </div>

        )}

      </div>

    </div>
  );
};

export default Product;