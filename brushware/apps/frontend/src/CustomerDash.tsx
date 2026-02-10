// CustomerDashboard.js

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom"; // Import Link component
import Logo from "./images/nzbrush_logo.png"; // Import NZ brush logo
import { useAuthContext } from "./contexts/AuthContext";
import { ArrowClockwise } from "react-bootstrap-icons";
import Loader from "./components/Loader";

function CustomerDashboard() {

  const navigate = useNavigate();
  const { state } = useAuthContext();
  const { isLoggedIn, init } = state;


  const [selectedBrush, setSelectedBrush] = useState<string | undefined>(undefined)

  return (
    <div className="">
      <div className="max-w-sm w-full mx-auto mt-20">
        <h2 className="text-4xl font-bold text-primary text-center">Welcome to NZ Brush</h2>
        <p className="text-lg font-bold text-primary text-center">Explore our services and products.</p>
        <br></br>
        <center>
          <div className="flex flex-col space-y-6">
            <Link to="/brush-selection">
              <button className="btn w-full">Start Customisation</button>
            </Link>
            
          </div>
        </center>
      </div>
    </div>
  );
}

export default CustomerDashboard;
