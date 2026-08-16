import React from "react";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Register from "./auth/Register"
import Home from "./page/Home";
import "./index.css"
import FileUpload from "./uploadFiles/FileUpload";

const App = () => {
  return (
    <>
      <Home/>
      <ToastContainer position="top-center" />
    </>
  );
};

export default App;