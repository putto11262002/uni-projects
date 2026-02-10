import React, { useEffect, useState } from "react";
import PrimaryMenu from "../../configs/primary-menu";
import { Link, Outlet, useNavigate } from "react-router-dom";
import api from "../../utils/api";
import UnseenOrdersBadge from "../UnseenOrdersBadge";
import { useAuthContext, EAuthActionType } from "../../contexts/AuthContext";
import {
  NotificationStatus,
  useNotification,
} from "../../contexts/notification-context";

export default function PrimaryLayout() {
  const { addNotification } = useNotification();
  const navigate = useNavigate();
  // State to check users log in status
  const { state, dispatch } = useAuthContext();
  // You can fetch the ordersCount using a hook or from your API
  const [unseenOrderCount, setUnseenOrderCount] = useState(0); // Initialize count
  // const navigate = useNavigate();
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        // Fetch orders and update the count
        const response = await api.get("/orders");
        setUnseenOrderCount(response.data.length); // Update count based on the fetched data
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchOrders();
  }, []);

  async function handleLogout() {
    try {
      const res = await api.post("/auth/logout");
      const data = res.data;
      dispatch({ type: EAuthActionType.LOGOUT });
      navigate("/");
      addNotification({
        message: "Successfully Logged Out",
        status: NotificationStatus.INFO,
      });
    } catch (err) {
      console.error(err);
    }
  }

  // Create a modified PrimaryMenu with the updated ordersCount prop
  const modifiedPrimaryMenu = PrimaryMenu.map((menuItem) =>
    menuItem.label === "Orders"
      ? {
          ...menuItem,
          icon: (
            <div className="icon-badge-container">
              {/* Add the Orders icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                className="bi bi-briefcase"
                viewBox="0 0 16 16"
              >
                <path d="M6.5 1A1.5 1.5 0 0 0 5 2.5V3H1.5A1.5 1.5 0 0 0 0 4.5v8A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 14.5 3H11v-.5A1.5 1.5 0 0 0 9.5 1h-3zm0 1h3a.5.5 0 0 1 .5.5V3H6v-.5a.5.5 0 0 1 .5-.5zm1.886 6.914L15 7.151V12.5a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5V7.15l6.614 1.764a1.5 1.5 0 0 0 .772 0zM1.5 4h13a.5.5 0 0 1 .5.5v1.616L8.129 7.948a.5.5 0 0 1-.258 0L1 6.116V4.5a.5.5 0 0 1 .5-.5z" />
              </svg>

              {/* Add the badge component */}
              {unseenOrderCount > 0 && (
                <UnseenOrdersBadge count={unseenOrderCount} />
              )}
            </div>
          ),
        }
      : menuItem
  );

  return (
    <div className="flex flex-col min-h-screen h-full">
      <div className="navbar bg-base-100 shadow-md grow-0">
        <div className="flex-1">
          <Link to={"/"}>
            <a className="btn btn-ghost normal-case text-xl">NZ Brush</a>
          </Link>
        </div>
        {state.isLoggedIn && (
          <div>
            <button
              className="btn bg-base-100 border-base-100 btn-sm"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        )}

        <div>
          <Link to={"/infoPage"}>
            <label
              tabIndex={0}
              className="rounded-full h-8 w-8 bg-base-200 flex items-center justify-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                className="bi bi-info-circle-fill"
                viewBox="0 0 16 16"
              >
                <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
              </svg>
            </label>
          </Link>
        </div>

        {/* <div className="flex-none">
          <button className="btn btn-ghost">John Doe</button>
        </div> */}
      </div>

      <div className="flex grow">
        <ul className="menu md:w-[18em] bg-base-100 shadow-md">
          {modifiedPrimaryMenu.map(({ path, icon, label }, idx) => (
            <li className="mb-2" key={idx}>
              <Link to={state.isLoggedIn ? path : "/"}>
                {icon}
                <span className="hidden md:inline-block">{label}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="grow py-3 px-3 overflow-scroll">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
