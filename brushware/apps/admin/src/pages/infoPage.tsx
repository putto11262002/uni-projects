import React from 'react';
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import staffDash from '../images/StaffDashboard.png';
import editBrush from '../images/EditBrush.png';
import staffView from '../images/StaffView.png';

export default function InfoPage() {
    const navigate = useNavigate();
    return (
        <>
            {/* Introduction  */}
            <h1 className="text-4xl font-bold text-primary text-center">User Guide</h1>
            <h2 className="text-2xl font-bold text-primary text-left">I. Introduction</h2>
            <h3 className="text-xl font-medium text-primary text-left">a. About Brushware</h3>
            <p>
                Brushware is a robust web application meticulously crafted for digital artists and graphic designers.
                It is tailored to cater to the needs of staff members, offering essential functionalities
                such as adding new staff, viewing orders, and promptly responding to customer inquiries.
                Brushware is designed to ensure customer satisfaction through efficient actions and seamless interactions.
            </p>
            <h3 className="text-xl font-medium text-primary text-left">b. Target Users</h3>
            <p>
                This documentation is specifically designed for the staff and administrators of NZ Brush,
                who are responsible for managing and gathering information related to brushware purchases through the
                Brushware web application.
            </p>
            <h3 className="text-xl font-medium text-primary text-left">c. System Requirements</h3>
            <p>To effectively utilize the software, users must meet the following criteria:</p>
            <p>- A modern web browser (such as Chrome, Firefox, or Safari).</p>
            <p>- A stable internet connection.</p>
            <h3 className="text-xl font-medium text-primary text-left">d. Troubleshooting</h3>
            <p>
                If you experience any technical difficulties or require assistance,
                please don't hesitate to reach out to the technical team at sales@nzbrush.co.nz
            </p>
            <br></br>

            {/* Getting Started  */}
            <h2 className="text-2xl font-bold text-primary text-left">II. Getting Started</h2>
            <figure><img src={staffDash} alt="StaffDash" /></figure>
            <h3 className="text-xl font-medium text-primary text-left">a. Accessing Brushware Admin</h3>
            <p>To access Brushware Admin, follow these simple steps:</p>
            <p>1.	Open your web browser.</p>
            <p>2.	Navigate to the following link: <Link className="link" to="https://admin.nzbrush.putdevs.com/">
                Brushware Page
            </Link>.</p>
            <h3 className="text-xl font-medium text-primary text-left">b. Logging In</h3>
            <p>Once you've accessed the Brushware Admin, follow these steps to log in:</p>
            <p>1. Email address: root@example.com</p>
            <p>2. Password: password</p>
            <p>2.	Click the "LOGIN" button.</p>
            <p>
                Please note that this default account is provided for staff to initially access the system.
                Staff can then add their new account using their actual email address.
                To add a new staff account, please refer to the following section.
            </p>
            <h3 className="text-xl font-medium text-primary text-left">c. Adding New Staff</h3>
            <p>To add a new staff member, follow these steps:</p>
            <p>1.	Navigate to the "Staff" section located on the left side of the navigation bar.</p>
            <p>2.	Click the "Add" button located on the right side of the page.</p>
            <p>3.	Fill in the required details.</p>
            <p>4.	Click the "Add" button to complete the process.</p>
            <br></br>

            {/* View Orders and Messages  */}
            <h2 className="text-2xl font-bold text-primary text-left">III. View Orders and Messages</h2>
            <figure><img src={staffView} alt="StaffView" /></figure>
            <h3 className="text-xl font-medium text-primary text-left">a. Viewing All Orders</h3>
            <p>To view all current orders, follow these steps:</p>
            <p>1.	Navigate to the "Orders" section on the left side of the navigation bar.</p>
            <p>2.	All current orders will be listed on this page.</p>
            <h3 className="text-xl font-medium text-primary text-left">b. Viewing All Messages</h3>
            <p>To view all messages and questions from customers, follow these steps:</p>
            <p>1.	Navigate to the "Messages" section on the left side of the navigation bar.</p>
            <p>2.	All messages and customer inquiries are displayed on this page.</p>
            <br></br>

            {/* Edit Products  */}
            <h2 className="text-2xl font-bold text-primary text-left">III. Editing Existed Products</h2>
            <figure><img src={editBrush} alt="EditBrush" /></figure>
            <p>To add/edit stage of products, follow these steps:</p>
            <p>1.	Navigate to the "Products" section on the left side of the navigation bar.</p>
            <p>2.	Choose which product to be edited.</p>
            <p>Please note:</p>
            <p>- For images, the system accepts png and jpeg files.</p>
            <p>- For 3D models, the system accepts obj and glb files.</p>

        </>
    )
}