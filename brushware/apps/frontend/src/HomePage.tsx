import React, { useEffect } from "react";
import { Link } from "react-router-dom"; // Import Link component
import { useAuthContext } from "./contexts/AuthContext";
import Loader from "./components/Loader";
function HomePage() {
  const { state } = useAuthContext();
  const { isLoggedIn, init } = state;

  // useEffect(() => {
  //   if (isLoggedIn) {
  //     navigate("/brush-selection");
  //   }
  // }, [isLoggedIn]);

  if (!init) {
    return <Loader />;
  }

  return (
    <div className="">
      <div className="max-w-sm w-full mx-auto mt-20">
        <h2 className="text-4xl font-bold text-primary text-center">Welcome to NZ Brush</h2>
        <p className="text-lg font-bold text-primary text-center">Explore our services and products.</p>
        <br></br>
        <center>
          {isLoggedIn ? <div className="flex flex-col space-y-6">
            <Link to="/brush-selection">
              <button className="btn w-full">Start Customisation</button>
            </Link>
            <br></br>
            <Link to="/educate">
              <a className="link">About Our Product</a>
            </Link>
          </div> : <div className="flex flex-col space-y-6">
            <Link to="/SignUp">
              <button className="btn w-full">Sign Up</button>
            </Link>
            <Link to="/Login">
              <button className="btn w-full">Login</button>
            </Link>
            <Link to="/continue-guest">
              <button className="btn w-full">Proceed as Guest</button>
            </Link>
            <br></br>
            <Link to="/educate">
              <a className="link">About Our Product</a>
            </Link>
          </div>}
        </center>
      </div>
    </div>
  );
}

export default HomePage;
