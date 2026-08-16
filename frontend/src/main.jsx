import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./index.css";
import router from "./routing/Router";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <ToastContainer
      position="top-right"
      autoClose={3000}
      theme="colored"
    />

    <RouterProvider router={router} />

  </React.StrictMode>
);