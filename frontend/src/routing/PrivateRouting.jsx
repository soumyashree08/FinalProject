import React, { useEffect, useState } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";

const PrivateRouting = ({ children }) => {
  const [loading,setLoading]=useState(true)
  const [tokenStatus, setTokenStatus] = useState(null);

  const verifyToken = async () => {
    try {
      await axios.get(
        "http://localhost:8085/public/verify-token",
        {
          withCredentials: true,
        }
      );

      setTokenStatus(true);
    } catch (error) {
      setTokenStatus(null);
    }
    finally{
        setLoading(false)
    }
  };

  useEffect(() => {
    verifyToken();
  }, []);

  if(loading){
    return <h1>We are loading the Dashboard...</h1>
  }

  return tokenStatus ? children : <Navigate to="/login" />;
};

export default PrivateRouting;