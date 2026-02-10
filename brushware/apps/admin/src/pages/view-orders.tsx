import React, { useState, useEffect } from "react";
import api from "../utils/api";
import { useAuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { ISpecification } from "../types/specification";
import styles from "./BrushDetails.module.css";

interface MyOrderProps {
  customerID: number;
  createdAt: string;
  _id: string;
  specification: ISpecification;
  purpose: string;
  baseBrush: string;
  quantity: number;
}

export default function ViewOrders() {
  const [orders, setOrders] = useState<MyOrderProps[]>([]);
  const { state } = useAuthContext();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showModal, setShowModal] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<MyOrderProps | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get("/orders");
        setOrders(response.data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchOrders();
  }, []);

  // Function to handle editing an order
  const editOrder = (orderId: string) => {
    // Navigate to the edit order route with the orderId as a parameter
    navigate(`/brush-details/${orderId}`);
  };
  // Function to delete an order by ID
  const deleteOrder = async (orderId: string) => {
    try {
      await api.delete(`/orders/${orderId}`);
      // Remove the deleted order from the local state
      setOrders((prevOrders) =>
        prevOrders.filter((order) => order._id !== orderId)
      );
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };
  // Function that converts the date into user friendly format
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const dateOptions: Intl.DateTimeFormatOptions = {
      day: "numeric",
      month: "numeric",
      year: "2-digit",
    };
    const timeOptions: Intl.DateTimeFormatOptions = {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    };

    const formattedDate = date.toLocaleDateString("en-GB", dateOptions);
    const formattedTime = date.toLocaleTimeString("en-GB", timeOptions);

    return `${formattedDate} ${formattedTime}`;
  };

  // Filter orders based on search query
  const filteredOrders = searchQuery
    ? orders.filter((order) => {
        // Combine purpose and baseBrush for searching
        const orderTitle = `${order.purpose} ${order.baseBrush}`;
        return orderTitle.toLowerCase().includes(searchQuery.toLowerCase());
      })
    : orders;

  return (
    <>
      {state.isLoggedIn && (
        <div className="max-w-[800px] w-full mx-auto mt-20">
          <h2 className="text-4xl font-bold text-primary text-center">
            My Orders
          </h2>
          <div className="mt-4 mb-4">
            <input
              type="text"
              className="border p-2 rounded w-full"
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>Date Created</th>
                  <th>Purpose</th>
                  <th>Brush Type</th>
                  <th>Quantity</th>
                  <th></th>
                  <th> </th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order._id}>
                    <td>{formatDate(order.createdAt)}</td>
                    <td>{order.purpose}</td>
                    <td>
                      {order.specification
                        ? order.specification.baseBrush
                        : "N/A"}
                    </td>
                    <td>{order.quantity}</td>
                    <td>
                      <button
                        className="btn btn-ghost btn-xs"
                        onClick={() => navigate(`/brush-details/${order._id}`)}
                      >
                        Details
                      </button>
                    </td>
                    <td>
                      <button
                        className="btn btn-danger btn-xs hover:bg-red-400"
                        onClick={() => {
                          setOrderToDelete(order);
                          setShowModal(true);
                        }}
                      >
                        Cancel
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {showModal && (
            <div className={styles.modal}>
              <div className={styles.modal_content}>
                <h2 className="text-lg font-bold text-primary text-center">
                  Are You Sure?
                </h2>
                <div className="text-center pb-5">
                  This will delete your order forever!
                </div>
                <button
                  className="btn btn-danger btn-xs hover:bg-green-500"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="btn btn-danger btn-xs hover:bg-red-400 float-right"
                  onClick={() => {
                    if (orderToDelete !== null) {
                      deleteOrder(orderToDelete._id);
                    }
                    setShowModal(false);
                  }}
                >
                  Confirm
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
