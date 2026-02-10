import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import logo from "./images/logo.png";
import rB from "./images/rollerBrush.jpeg";
import pB from './images/plasticCoreRollerBrush.jpeg';
import tB from './images/tubeBrush.png';
import sB from './images/stripBrush2.jpeg';
import mB from './images/stripBrush.png';
import bB from './images/nzbrushBackground.jpeg';

// educate customers page - this is the page that will be displayed when the user clicks on the "about our product" button on the home page

function Educate() {
  const navigate = useNavigate();

  return (
    <>
      

      
<div className="hero min-h-screen bg-base-200" style={{backgroundImage: `url(${bB})`}}>
<div className="hero-overlay bg-opacity-50"></div>
<div className="hero-content flex-col lg:flex-row">
  <div className="text-white">
            <h1 className="text-5xl font-bold">Customised Brushware: <br></br>Solution for Cleaning and Hygiene</h1>
            <p className="py-6 break-normal md:break-all font-bold text-lg">
              At NZ Brush, we believe that one size doesn't fit all when it comes to brushes.
              That's why we offer you the opportunity to unlock the true potential of your cleaning
              and grooming routines with our customized brushware solutions. 
              <br></br>
              Whether you're a professional
              looking for brushes tailored to your industry or an individual seeking the perfect brush for a unique
              task, we've got you covered. 
              <br></br>
              Our team of experts will work closely with you to design and craft
              brushes that meet your specific needs, from materials and sizes to bristle types and shapes.
              <br></br>
              Experience the difference of brushware that's made just for you,
              enhancing efficiency and performance in every stroke.
              <br></br>
              Make a statement with personalized brushware from NZ Brush – where innovation meets your needs.
            </p>
            <br></br>
            <Link to="/continue-guest">
            
            <div>
            <button className="btn btn-primary self-center">Shop Now</button>
            
            </div>
            </Link>
            </div>
          </div>
        </div>
        <br></br>
        <h2 className="text-2xl font-bold text-primary text-center">About Our Products</h2>
        <br></br>
      <div className="grid grid-rows-2 grid-flow-col gap-6 snap-x ">

        <div className="card w-96 bg-base-100 shadow-xl snap-center ">
          <figure><img src={tB} alt="TubeBrush" /></figure>
          <div className="card-body">
            <h2 className="card-title">
              Tube Brush
              <div className="badge badge-secondary">NEW</div>
            </h2>
            <p className="">
              Tube brushes are expertly engineered cleaning instruments created specifically
              for the thorough cleaning of the inner surfaces of tubes, pipes, and cylindrical objects.
              </p>
              <p>
              They are extensively employed across a wide range of industries, including plumbing,
              automotive, manufacturing, and medical equipment maintenance, among others,
              to ensure meticulous cleanliness and optimal performance.
            </p>
            <br></br>

            <div className="card-actions justify-end">
              <div className="badge badge-outline">Tube Brushes</div>
              <div className="badge badge-outline">Plumbing</div>
              <div className="badge badge-outline">Automotive</div>
            </div>
          </div>
        </div>

        <div className="card w-96 bg-base-100 shadow-xl snap-center">
          <figure><img src={rB} alt="RollerBrush" /></figure>
          <div className="card-body">
            <h2 className="card-title">
              Fruit Roller Brush
              <div className="badge badge-secondary">NEW</div>
            </h2>
            <p>
            These Roller Brushes are designed to clean fruits without
            causing any damage while preserving their hygiene and quality.
            </p>
            <div className="card-actions justify-end">
              <div className="badge badge-outline">Roller Brushes</div>
              <div className="badge badge-outline">Cleaning Fruits</div>
              <div className="badge badge-outline">Hygiene & Quality</div>
            </div>
          </div>
        </div>

        <div className="card w-96 bg-base-100 shadow-xl snap-center">
          <figure><img src={pB} alt="PlasticBrush" /></figure>
          <div className="card-body">
            <h2 className="card-title">
              Plastic Core Roller Brush
              <div className="badge badge-secondary">NEW</div>
            </h2>
            <p>
            Also known as drum brushes or cylinder brushes, serve various industries, including 
            cleaning, surface finishing, material handling, food production, and conveyors.
            </p>
            <div className="card-actions justify-end">
              <div className="badge badge-outline">Plastic Core Roller Brushes</div>
              <div className="badge badge-outline">Cleaning</div>
            </div>
          </div>
        </div>

        <div className="card w-96 bg-base-100 shadow-xl snap-center">
          <figure><img src={mB} alt="MStripBrush" /></figure>
          <div className="card-body">
            <h2 className="card-title">
              Metal Strip Brush
              <div className="badge badge-secondary">NEW</div>
            </h2>
            <p>
              Metal-backed strip brushes serve as versatile cleaning implements
              frequently utilized in sealing, dusting, cleaning, and conveyor tasks.
              The presence of metal backing material contributes to the brushes' robustness
              and long-lasting performance.
            </p>
            <div className="card-actions justify-end">
              <div className="badge badge-outline">Metal Backed Strip Brushes</div>
              <div className="badge badge-outline">Versatile Cleaning Tools</div>
              <div className="badge badge-outline">Rigidity</div>
              <div className="badge badge-outline">Durability</div>
            </div>
          </div>
        </div>

        <div className="card w-96 bg-base-100 shadow-xl snap-center ">
          <figure><img src={sB} alt="StripBrush" /></figure>
          <div className="card-body">
            <h2 className="card-title">
              Strip Brush
              <div className="badge badge-secondary">NEW</div>
            </h2>
            <p>
              Strip brushes offer versatility for tasks like sealing, dusting, cleaning,
              and conveyors, with a choice of plastic or wood backing to suit specific needs.
            </p>
            <div className="card-actions justify-end">
              <div className="badge badge-outline">Strip Brushes</div>
              <div className="badge badge-outline">Versatile Cleaning Tools</div>
              {/* <div className="badge badge-outline">Plastic</div>
              <div className="badge badge-outline">Wood</div> */}
            </div>
          </div>
        </div>

      </div>
    </>
  );

}

export default Educate;