import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import reportWebVitals from "./reportWebVitals";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import PrimaryLayout from "./components/layouts/primary-layout";
import ViewStaff from "./pages/view-staff";
import ViewOrders from "./pages/view-orders";
// import ProductList from "./pages/brushes-list";
import BrushList from "./pages/brushes-list";
import InfoPage from "./pages/infoPage";
import BrushDetails from "./pages/Brushdetails";
import ViewMessages from "./pages/messages";
import AddStaff from "./pages/add-staff";
import NotificationContextProvider from "./contexts/notification-context";
import AuthContextProvider from "./contexts/AuthContext";
import Notifications from "./components/common/notifications";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import BrushFilePage from "./pages/brush-file";
import LoginPage from "./pages/login";
import ProtectedRoute from "./components/protected-route";
const queryClient = new QueryClient();
const router = createBrowserRouter([
  {

  },
  {
    element: <LoginPage/>,
    path: "login"
  },
  {
    element: <PrimaryLayout />,
   children: [
    {
      element: <ProtectedRoute/>,
      children:   [
        {
          path: "staffs/add",
          element: <AddStaff />,
        },
        {
          path: "staffs",
          element: <ViewStaff />,
        },
  
        {
          path: "/",
          element: <Dashboard />,
        },
        {
          path: "orders",
          element: <ViewOrders />,
        },
        {
          path: "messages",
          element: <ViewMessages />,
        },
        {
          path: "brushList",
          element: <BrushList />,
        },
        {
          path: "infoPage",
          element: <InfoPage />,
        },
        {
          path: "brush-details/:id", // Define the route for the BrushDetails component
          element: <BrushDetails />,
        },
        {
          path: "brush/:slug/file",
          element: <BrushFilePage/>
        }
      ],
    }
   ]
  },
]);

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);
root.render(
  <React.StrictMode>
    <NotificationContextProvider>
      <Notifications />
      <AuthContextProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </AuthContextProvider>
    </NotificationContextProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
