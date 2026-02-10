import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import infoPg from "./images/Info_Page.png";
import formPg from "./images/Create Brush.png";
import logPage from "./images/LoggedInPage.png";
import orderPage from "./images/MyOrderPage.png";

// User Guide - End user documentation
function helpPage() {
    const navigate = useNavigate();

    return (
        <>
            {/* Introduction  */}
            <h1 className="text-4xl font-bold text-primary text-center">User Guide</h1>
            <h2 className="text-2xl font-bold text-primary text-left">I. Introduction</h2>
            <h3 className="text-xl font-medium text-primary text-left">a. About Brushware</h3>
            <p>
                Brushware is a robust web application meticulously crafted for digital artists and graphic designers.
                It offers a diverse array of brushes and tools, enabling users to craft exquisite digital artwork and illustrations.
            </p>
            <h3 className="text-xl font-medium text-primary text-left">b. Target Users</h3>
            <p>
                This documentation is designed for customers of NZ Brush who are interested in
                purchasing brushes and customizing them through the Brushware web application.
            </p>
            <h3 className="text-xl font-medium text-primary text-left">c. System Requirements</h3>
            <p>To enjoy the full capabilities of Brushware, you will need:</p>
            <p>- A modern web browser (such as Chrome, Firefox, or Safari).</p>
            <p>- A stable internet connection.</p>
            <br></br>

            {/* Getting Started  */}
            <h2 className="text-2xl font-bold text-primary text-left">II. Getting Started</h2>
            <figure><img src={infoPg} alt="InfoPage" /></figure>
            <h3 className="text-xl font-medium text-primary text-left">a. Accessing Brushware</h3>
            <p>
                To access the web application for Brushware, simply open your web browser and navigate to:
                <Link
                    className="link"
                    to="http://nzbrush.putdevs.com"
                >
                    Brushware Page
                </Link>.
            </p>
            <h3 className="text-xl font-medium text-primary text-left">b. Creating an Account/Sign Up</h3>
            <p>
                If you don't have an existing account with NZ Brush, you can easily create one.
                The sign-up process will prompt you to provide essential details, including your email, name, and physical address.
            </p>
            <h3 className="text-xl font-medium text-primary text-left">c. Logging In</h3>
            <p>- Click the "Log In" button.</p>
            <p>- Enter your credentials and click "Log In."</p>
            <h3 className="text-xl font-medium text-primary text-left">d. Continuing as a Guest</h3>
            <p>
                Customers have the option to place brush orders without creating an account with NZ Brush.
                Simply provide your details, including your email address, name, and physical address, to proceed with your brush order.
            </p>
            <h3 className="text-xl font-medium text-primary text-left">e. Dashboard Overview</h3>
            <p>
                Upon successful login, you'll find yourself on the dashboard — the central hub of your Brushware experience.
                Here, you can initiate new brush orders and explore featured brushes.
            </p>
            <figure><img src={logPage} alt="LogPage" /></figure>
            <br></br>

            {/* Brush Type  */}
            <h2 className="text-2xl font-bold text-primary text-left">III. Brush Types & Create Custom Brushes</h2>
            <figure><img src={formPg} alt="BrushPage" /></figure>
            <h3 className="text-xl font-medium text-primary text-left">a. Viewing Available Brushes</h3>
            <p>
                - Click "Start Customization" if you're on the Dashboard page (when logged in) or
                navigate to "Brush Selection" after filling in details for "Continue as Guest."
            </p>
            <p>- Browse and discover the diverse range of available brush types.</p>
            <h3 className="text-xl font-medium text-primary text-left">b. Selecting a Brush Type</h3>
            <p>Click on a brush type that you wish to begin customising.</p>
            <h3 className="text-xl font-medium text-primary text-left">c. Adjusting Brush Parameters</h3>
            <p>Enter brush parameters in millimeters (mm), select brush colors, and add any additional notes if desired.</p>
            <h3 className="text-xl font-medium text-primary text-left">d. Previewing Custom Brushes</h3>
            <p>
                The brush's visual preview is displayed on the left-hand side of the form, providing users with a visual reference.
                Please note that this visualisation is purely for aesthetics.
            </p>
            <br></br>

            {/* Placing Orders  */}
            <h2 className="text-2xl font-bold text-primary text-left">IV. Placing Orders</h2>
            <figure><img src={orderPage} alt="OrderPage" /></figure>
            <h3 className="text-xl font-medium text-primary text-left">a. Submitting Custom Brushes</h3>
            <p>After entering all the required brush parameters, click the "Submit" button to place your order.</p>
            <h3 className="text-xl font-medium text-primary text-left">b. Waiting for Confirmation</h3>
            <p>Please allow a few seconds for your order to be processed.</p>
            <h3 className="text-xl font-medium text-primary text-left">c. Reviewing and Editing Orders</h3>
            <p>
                You can view your recent orders under "MY ORDERS" located in the navigation bar at the top right of the screen.
                Review your ordered brushes and make any necessary edits or removals.
            </p>
            <br></br>

            {/* Managing Your Account  */}
            <h2 className="text-2xl font-bold text-primary text-left">V. Managing Your Account</h2>
            <h3 className="text-xl font-medium text-primary text-left">Logging Out</h3>
            <p>To log out, click on the triangle icon in the top right corner of the screen and select "Sign Out."</p>
            <br></br>

            {/* Troubleshooting  */}
            <h2 className="text-2xl font-bold text-primary text-left">VI. Troubleshooting</h2>
            <h3 className="text-xl font-medium text-primary text-left">a. Common Issues</h3>
            <p>Common issues that users may encounter include:</p>
            <p>- Brush lag or performance problems.</p>
            <p>- Brush submission errors.</p>
            <p>- Account-related issues.</p>
            <h3 className="text-xl font-medium text-primary text-left">b. Contacting Support</h3>
            <p>
                If you experience any technical difficulties or require assistance,
                please don't hesitate to reach out to our dedicated support team at sales@nzbrush.co.nz
            </p>
        </>
    );
}

export default helpPage;