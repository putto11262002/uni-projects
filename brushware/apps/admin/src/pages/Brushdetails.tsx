import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/api";
import styles from "./BrushDetails.module.css";
import Loader from "../components/Loader";
import { ICustomer } from "../types/customer";

// Define the specification interface
interface ISpecification {
  attributes: Record<string, string>;
  comment: string;
  baseBrush: string;
}

interface OrderDetailsType {
  _id: number;
  specification: ISpecification;
  purpose: string;
  baseBrush: string;
  comment: string;
}

function BrushDetails() {
  const { id } = useParams();
  const [customerId, setCustomerId] = useState<string | undefined>(undefined)
  const [customer, setCustomer] = useState<undefined | ICustomer>(undefined)
  const [orderDetails, setOrderDetails] = useState<OrderDetailsType | null>(
    null
  );

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<ISpecification>({
    attributes: {},
    comment: "", // Initialize with an empty string
    baseBrush: "",
  });

  const apiUrl = "/orders/staff"; // Updated API URL with port 3001

  useEffect(() => {
    fetchOrderDetails();
  }, [id]);

  useEffect(() => {
    if (customerId){
      fetchCustomer()
    }
  }, [customerId])

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    // Check if the value is an empty string
    const sanitizedValue =
      value === "" ? null : !isNaN(Number(value)) ? parseFloat(value) : value;

    setFormData(
      (prevData) =>
        ({
          ...prevData,
          attributes: {
            ...prevData.attributes,
            [name]: sanitizedValue,
          },
        } as ISpecification)
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (orderDetails && formData) {
      try {
        const response = await api.put(`${apiUrl}/${id}`, {
          ...orderDetails,
          specification: formData,
          baseBrush: formData.baseBrush, // Preserve the baseBrush value
        });

        fetchOrderDetails();
        setShowModal(false);
      } catch (err) {
        console.error("Error updating order:", err);
      }
    }
  };

  const generateDisplayFields = () => {
    if (!formData.attributes) {
      console.error("formData.attributes is undefined or null.");
      return null;
    }
    return Object.entries(formData.attributes).map(([key, value]) => (
      <tr key={key}>
        <th>{key}:</th>
        <td>{value}</td>
      </tr>
    ));
  };

  const generateInputFields = () => {
    if (!formData.attributes) {
      console.error("formData.attributes is undefined or null.");
      return null;
    }
    return Object.entries(formData.attributes).map(([key, value]) => (
      <div key={key}>
        <label>
          {key}:
          <input
            type="text"
            name={key}
            value={value}
            onChange={handleInputChange}
            className="float-right"
          />
        </label>
      </div>
    ));
  };

  const fetchCustomer = async () => {
    try{
      const res = await api.get(`/customers/${customerId}`)
      const customer = res.data;
      setCustomer(customer)
    }catch(err){
      console.error(err)
    }
  }

  const fetchOrderDetails = async () => {
    try {
      const res = await api.get(`${apiUrl}/${id}`);
      const paginatedData = res.data;

      // Check if specification and attributes exist before using them
      if (
        paginatedData.specification &&
        paginatedData.specification.attributes
      ) {
        const attributes = paginatedData.specification.attributes;

        if (attributes) {
          const convertedAttributes: Record<string, string> = Object.keys(
            attributes
          ).reduce((acc, key) => {
            const value = attributes[key];
            acc[key] = typeof value === "number" ? String(value) : value;
            return acc;
          }, {} as Record<string, string>);

          setFormData({
            attributes: convertedAttributes,
            comment: paginatedData.specification.comment,
            baseBrush: paginatedData.specification.baseBrush,
          });
        } else {
          console.log("Error: attributes is null");
        }

        setOrderDetails(paginatedData);
        setCustomerId(paginatedData.customer)
     
      } else {
        console.log("Specification or attributes are undefined or empty.");
      }
    } catch (error) {
      console.error("Error fetching order details:", error);
    }
  };

  if (!orderDetails) return <Loader />;

  return (
    <div className="max-w-sm w-full mx-auto mt-20 border rounded-lg py-5 overflow-scroll px-4">
      <h1 className="text-lg font-bold text-primary text-center pt-5">
        Order Details
      </h1>
      <table className="table border-collapse w-full">
        <thead>
          <tr>
            <th>ID: {id}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Brush type:</th>
            <td>{formData.baseBrush}</td>
          </tr>
          <tr>
            <th>Purpose:</th>
            <td>{orderDetails.purpose}</td>
          </tr>
          {generateDisplayFields()}
          <tr>
            <th className="">
              General Comments:
            </th>
            <td>{formData.comment}</td>
          </tr>

          <tr>
        <th>Customer Contact Name</th>
        <td>{customer?.contactName}</td>
      </tr>
      <tr>
        <th>Customer Contact Email</th>
        <td>{customer?.email}</td>
      </tr>
      <tr>
        <th>Customer Company Name</th>
        <td>{customer?.companyName}</td>
      </tr>
        </tbody>
      </table>

      <button className="btn btn-xs mx-auto" onClick={() => setShowModal(true)}>
        Edit
      </button>

      {showModal && (
        <div className={styles.modal}>
          <div className={styles.modal_content}>
            <h2 className="text-lg font-bold text-primary">
              Edit Order Details
            </h2>
            <form onSubmit={handleSubmit}>
              {generateInputFields()}
              <div className="pb-4">
                <label>General comments:</label>
                <input
                  type="text"
                  name="comment"
                  value={formData.comment || ""}
                  onChange={handleInputChange}
                  className="float-right"
                />
              </div>
              <div className={styles.submit}>
                <button className="btn btn-xs" type="submit">
                  Update Order
                </button>
              </div>
              <div className={styles.close}>
                <button
                  className="btn btn-ghost btn-xs"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default BrushDetails;
