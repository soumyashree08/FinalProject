import { createBrowserRouter } from "react-router-dom";
import Registration from "../auth/Register";
import Login from "../auth/Login";
import VerifyOTP from "../auth/VerifyOTP";
import Dashboard from "../Dashboard/Dashboard";
import Home from "../pages/Home";
import Profile from "../Dashboard/Profile";
import FileUpload from "../uploadFiles/FileUpload";
import Product from "../Dashboard/Product";
import Report from "../Dashboard/Report";
import Settings from "../Dashboard/Settings";
import PrivateRouting from "./PrivateRouting";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/register",
    element: <Registration />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/verify-otp",
    element: <VerifyOTP />,
  },
  {
    path: "/uploadFile",
    element: <FileUpload />,
  },
  {
  path: "/dashboard",
  element: (
    <PrivateRouting>
      <Dashboard />
    </PrivateRouting>
  ),
  children: [
    {
      path: "user",
      element: <Profile />,
    },
    {
      path: "product",
      element: <Product />,
    },
    {
      path: "report",
      element: <Report />,
    },
    {
      path: "settings",
      element: <Settings />,
    },
  ],
},
]);

export default router;