import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "./utils/api";
import styles from "./BrushDetails.module.css";
import Loader from "./components/Loader";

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
  const [orderDetails, setOrderDetails] = useState<OrderDetailsType | null>(
    null
  );

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<ISpecification>({
    attributes: {},
    comment: "", // Initialize with an empty string
    baseBrush: "",
  });

  useEffect(() => {
    if (orderDetails) {
      // Update formData with the fetched data
      setFormData({
        attributes: orderDetails.specification.attributes,
        comment: orderDetails.specification.comment || "",
        baseBrush: orderDetails.specification.baseBrush || "",
      });
      // setComment(orderDetails.specification.comment || "");
    }
  }, [orderDetails]);

  useEffect(() => {
    fetchOrderDetails();
  }, [id]);
  const [, forceUpdate] = useState(null);

  // const [baseBrush, setBaseBrush] = useState<string | null>(null); // Initialize as null
  // const [comment, setComment] = useState<string | null>(null); // Initialize as null

  // useEffect(() => {
  //   // Simulate an API call to set the value of baseBrush
  //   setTimeout(() => {
  //     if (orderDetails && orderDetails.baseBrush) {
  //       setBaseBrush(orderDetails.baseBrush);
  //     }
  //   }, 2000); // Simulate a 2-second delay
  // }, [orderDetails]);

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
        const response = await api.put(`/orders/${id}`, {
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

  const fetchOrderDetails = async () => {
    try {
      const res = await api.get(`/orders/${id}`);
      const paginatedData = res.data;
      setOrderDetails(paginatedData);
      if (
        orderDetails &&
        orderDetails.specification &&
        orderDetails.specification.attributes
      ) {
        const attributes = orderDetails.specification.attributes;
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
            comment: orderDetails.specification.comment,
            baseBrush: orderDetails.specification.baseBrush,
          });
        } else {
          console.log("Error: attributes is null");
        }
      } else {
        console.error(
          "Data, specifications, or the first specification is undefined:",
          res.data
        );
      }
    } catch (error) {
      console.error("Error fetching order details:", error);
    }
  };

  if (!orderDetails) return <Loader />;

  return (
    <div className="max-w-sm w-full mx-auto mt-20 border rounded-lg pb-2">
      <h1 className="text-lg font-bold text-primary text-center pt-5">
        Order Details
      </h1>
      <table className="table border-collapse max-w-sm">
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
            <th className="text-lg font-bold text-primary pl-3">
              General Comments:
            </th>
          </tr>
        </tbody>
      </table>
      <div className={styles.comment}>
        {formData.comment}
      </div>
      <button
        className="btn btn-xs mx-auto"
        onClick={() => setShowModal(true)}
      >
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
