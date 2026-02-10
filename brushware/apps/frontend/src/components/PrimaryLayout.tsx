import React from "react";
import NavBar from "./NavBar";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";

function PrimaryLayout() {
  return (
    <>
      <NavBar />
        <main className="mx-auto w-full px-2 py-3 pt-4 h-full">
        <Outlet />
        </main>
        
  

      {/* <Footer /> */}
    </>
  );
}

export default PrimaryLayout;
