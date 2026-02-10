
import React, { useState, useEffect } from "react";
import api from "./utils/api";
import { useParams } from "react-router-dom";
/** 
type EditOrderFormProps = {
    orderId?: string;
  };
  
function EditOrderForm({ orderId }: EditOrderFormProps) {
  const { id } = useParams();
  const [orderData, setOrderData] = useState({
    purpose: "",
    baseBrush: "",
    specifications: ""
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrderData = async () => {
      try {
        const response = await api.get(`/orders/${id}`);
        setOrderData(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching order:", err);
        setError("Failed to fetch order data.");
        setLoading(false);
      }
    };
    
    fetchOrderData();
  }, [orderId]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setOrderData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await api.put(`/orders/${id}`, orderData);
      alert("Order updated successfully!");
    } catch (err) {
      console.error("Error updating order:", err);
      alert("Failed to update order. Please try again.");
    }
  };

  if (loading) return <div>Loading order details...</div>;
  if (error) return <div>{error}</div>;

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Purpose:
          <input
            type="text"
            name="purpose"
            value={orderData.purpose}
            onChange={handleChange}
          />
        </label>
      </div>

      <div>
        <label>
          Brush Type:
          <input
            type="text"
            name="baseBrush"
            value={orderData.baseBrush}
            onChange={handleChange}
          />
        </label>
      </div>
      <div>
        <button type="submit">Update Order</button>
      </div>
    </form>
  );
}

export default EditOrderForm;
*/
